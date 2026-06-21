let cluster_ = [];

let clusterHash_ = {};

const cluster = {
  setCluster: function (cluster) {
    cluster_ = cluster;

    cluster_.forEach(function (clusterTuple) {
      clusterHash_[clusterTuple[4]] = {
        year_from: clusterTuple[2],
        year_to: clusterTuple[3],
        lat: clusterTuple[0],
        lng: clusterTuple[1],
      };
    });
  },
  getPosition: function (placeId) {
    if ({}.hasOwnProperty.call(clusterHash_, placeId)) {
      return clusterHash_[placeId];
    }

    return null;
  },
  getCluster: function () {
    return cluster_;
  },
};

export default cluster;
