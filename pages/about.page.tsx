import * as React from "react";
import { BlogLayout } from "../../components/layout/blog-layout/BlogLayout";
import { StyledLink } from "../../components/styled-link/StyledLink";

const OldAMSAboutPage = () => (
  <BlogLayout title={"About OldAms.nl"}>
    <p>
      This project is inspired by <StyledLink href="http://www.oldsf.org/">OldSF.org</StyledLink>.
    </p>
    <p>
      <i>Disclaimer: We are not affiliated with Amsterdam City Archives/beeldbank</i>
    </p>
    <h2>What is the source of the images?</h2>
    <p>
      The source of the images is{" "}
      <StyledLink href="http://beeldbank.amsterdam.nl/">Amsterdam City Archives/beeldbank</StyledLink>.
    </p>
    <p>
      We used public API provided by that service to aggregate collection of photos and geocoded each photo to put them
      on Google Maps.
    </p>
    <p>
      We have ~ 1/5 of the content available on the web site and are working on improving geocoding mechanism to put
      another part for areas like Amstelveen and others.
    </p>
    <h2>Who created this service?</h2>
    <p>
      <StyledLink href="https://twitter.com/viatsko">@viatsko</StyledLink> &amp;{" "}
      <StyledLink href="https://fedosikhina.design">@fedosikhina</StyledLink> created it during weekend trips in
      Netherlands.
    </p>
    <p>
      If you want to know more, we've recently published the whole process on Medium{" "}
      <StyledLink href="https://medium.com/@viatsko/oldams-nl-the-process-of-creating-the-largest-collection-of-historical-photos-of-amsterdam-on-map-eff3e7d34b86#.pgqeq5vc3">
        OldAms.nl — the process of creating the largest collection of historical photos of Amsterdam on map
      </StyledLink>
      .
    </p>
    <p>
      Also, the <a href="https://github.com/viatsko/oldams">source code</a> is available on GitHub.
    </p>
    <div className="share-button">
      <div
        className="fb-like"
        data-href="https://oldams.nl/"
        data-layout="button_count"
        data-action="like"
        data-size="small"
        data-show-faces="false"
        data-share="true"
      />
    </div>
    <div className="share-button">
      <a className="twitter-share-button" href="https://twitter.com/intent/tweet">
        Tweet
      </a>
    </div>
    <div id="fb-root" />
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(d, s, id) {
      var js, fjs = d.getElementsByTagName(s)[0];
      if (d.getElementById(id)) return;
      js = d.createElement(s); js.id = id;
      js.src = "//connect.facebook.net/en_GB/sdk.js#xfbml=1&version=v2.7&appId=265011750193902";
      fjs.parentNode.insertBefore(js, fjs);
    }(document, 'script', 'facebook-jssdk'));window.twttr = (function(d, s, id) {
      var js, fjs = d.getElementsByTagName(s)[0],
      t = window.twttr || {};
      if (d.getElementById(id)) return t;
      js = d.createElement(s);
      js.id = id;
      js.src = "https://platform.twitter.com/widgets.js";
      fjs.parentNode.insertBefore(js, fjs);

      t._e = [];
      t.ready = function(f) {
      t._e.push(f);
    };

      return t;
    }(document, "script", "twitter-wjs"));`,
      }}
    />
  </BlogLayout>
);

export default OldAMSAboutPage;
