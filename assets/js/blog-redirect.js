'use strict';
{
  const {target, anchors} = document.currentScript.dataset;
  if (anchors === undefined || anchors.split(' ').includes(location.hash.slice(1))) {
    location.replace(target + location.search + location.hash);
  }
}
