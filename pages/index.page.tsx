import * as React from "react";
import GoogleMapReact from "google-map-react";
import "../oldams/MarkerClusterer";
import cluster from "../oldams/cluster";
import origPlaces from "../../httpdocs/bapi/oldams/places.json";
import { Layout } from "../components/layout/Layout";
import { HEADER_HEIGHT } from "../components/header-old/HeaderOld";
import { Modal } from "../components/modal/Modal";
import { fetchTerms } from "../oldams/fetchTerms";
import { makeStyles } from "@material-ui/core/styles";
import { Slider } from "../components/slider/Slider";
import useDebounce from "../hooks/useDebounce";

const places = origPlaces.map((place) => {
  return { ...place, year_from: parseInt(place.year_from, 10), year_to: parseInt(place.year_to) };
});

const useStyles = makeStyles(() => ({
  container: {
    // marginTop: HEADER_HEIGHT,
    height: `calc(100vh - ${HEADER_HEIGHT}px)`,
    width: "100%",
    position: "relative",
  },
  yearsSlider: {
    padding: 30,
    background: "#fff",
    position: "absolute",
    zIndex: 1,
    top: 50,
    right: 50,
    width: "300px",
  },
  photos: {
    textAlign: "center",
  },
  photo: {
    maxWidth: "100%",
  },
  link: {
    color: "inherit",
  },
}));

const defaultProps = {
  center: {
    lat: 52.379189,
    lng: 4.899431,
  },
  zoom: 15,
  maxZoom: 30,
  minZoom: 10,
  mapTypeId: "terrain",
  mapTypeControl: true,
  streetViewControl: true,
  panControl: true,
  styles: [
    {
      featureType: "administrative.land_parcel",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "landscape.man_made",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "transit",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "road.highway",
      elementType: "labels",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "poi.business",
      stylers: [{ visibility: "off" }],
    },
  ],
};

const OldAmsPage = () => {
  const styles = useStyles();

  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedPlaces, setSelectedPlaces] = React.useState<string[]>([]);
  const [photos, setPhotos] = React.useState<any[]>([]);
  const [years, setYears] = React.useState([1855, 1999]);

  const mapRef = React.useRef<any>(null);
  const mapsRef = React.useRef<any>(null);
  const markerClusterRef = React.useRef<any>(null);

  const debouncedYears = useDebounce(years, 500);

  React.useEffect(() => {
    if (!selectedPlaces?.length) {
      return;
    }

    (async function () {
      const photos = await fetchTerms(selectedPlaces);
      setPhotos(photos);
    })();
  }, [selectedPlaces]);

  React.useEffect(() => {
    updateCluster();
  }, [debouncedYears]);

  const updateCluster = React.useCallback(() => {
    if (!mapsRef.current) {
      return;
    }
    const yearFrom = debouncedYears[0];
    const yearTo = debouncedYears[1];

    const fullCluster = cluster.getCluster();

    const markers = [];

    fullCluster.forEach(function (clusterPair) {
      // console.log(clusterPair);
      // return;
      let mapsMarker;

      if (clusterPair.year_from >= yearFrom && clusterPair.year_to <= yearTo) {
        mapsMarker = new mapsRef.current.Marker({
          flat: true,
          title: clusterPair.id,
          position: {
            lat: parseFloat(clusterPair.lat),
            lng: parseFloat(clusterPair.lng),
          },
        });

        mapsRef.current.event.addListener(mapsMarker, "click", function () {
          const places = [mapsMarker.getTitle()];
          setPhotos([]);
          setSelectedPlaces(places);
          setIsModalOpen(true);
        });

        markers.push(mapsMarker);
      }
    });

    markerClusterRef.current.clearMarkers();
    markerClusterRef.current.addMarkers(markers);
  }, [debouncedYears]);

  const handleApiLoaded = React.useCallback((map, maps) => {
    mapRef.current = map;
    mapsRef.current = maps;

    const markers = [];

    cluster.setCluster(places);

    places
      .filter((place) => {
        return place.year_from >= debouncedYears[0] && place.year_to <= debouncedYears[1];
      })
      .forEach(function (marker) {
        const mapsMarker = new maps.Marker({
          flat: true,
          title: marker.id,
          position: {
            lat: parseFloat(marker.lat),
            lng: parseFloat(marker.lng),
          },
        });

        maps.event.addListener(mapsMarker, "click", function () {
          const places = [mapsMarker.getTitle()];
          setPhotos([]);
          setSelectedPlaces(places);
          setIsModalOpen(true);
        });

        markers.push(mapsMarker);
      });

    markerClusterRef.current = new MarkerClusterer(map, markers, {
      imagePath: "https://viatsko.me/assets/oldams/ma",
      gridSize: 35,
      maxZoom: 18,
      zoomOnClick: false,
    });

    maps.event.addListener(markerClusterRef.current, "clusterclick", function (subCluster) {
      const places = [];
      const clusterMarkers = subCluster.getMarkers();

      // if (clusterMarkers.length > 150) {
      //     $photosInner.html(
      //         '<p style="color:red">Please zoom-in before clicking marker, you\'re too far</p>'
      //     );

      //     return;
      // }

      clusterMarkers.forEach(function (marker) {
        places.push(marker.getTitle());
      });

      setPhotos([]);
      setSelectedPlaces(places);
      setIsModalOpen(true);
    });
  }, []);

  return (
    <Layout title={"OldAms"}>
      <div className={styles.container}>
        <div className={styles.yearsSlider}>
          <Slider
            label={"Pick a date range:"}
            min={1855}
            max={1999}
            value={years}
            onChange={(e: any, value: number | number[]) => setYears(value as number[])}
          />
        </div>
        <GoogleMapReact
          bootstrapURLKeys={{ key: "YOUR_GOOGLE_API_KEY" }}
          defaultCenter={defaultProps.center}
          defaultZoom={defaultProps.zoom}
          yesIWantToUseGoogleMapApiInternals
          onGoogleApiLoaded={({ map, maps }) => handleApiLoaded(map, maps)}
        />
      </div>
      <Modal hideTitle={true} title={"Photos"} isOpen={isModalOpen} onSetIsOpen={setIsModalOpen}>
        <div className={styles.photos}>
          {photos
            .filter((photo) => {
              return photo.year_from >= debouncedYears[0] && photo.year_to <= debouncedYears[1];
            })
            .map((photo) => {
              const fullPhoto = "https://d1b6qx0io027tg.cloudfront.net/thumbs/500x500/" + photo.enclosure_url;

              return (
                <div key={`${photo.enclosure_url}`}>
                  <p>
                    <a href={photo.link} rel={"nofollow"}>
                      <img src={fullPhoto} className={styles.photo} />
                    </a>
                    <br />
                    <a href={photo.link} className={styles.link} rel={"nofollow"}>
                      {photo.title} ({photo.dt})
                    </a>
                  </p>
                </div>
              );
            })}
        </div>
      </Modal>
    </Layout>
  );
};

export default OldAmsPage;
