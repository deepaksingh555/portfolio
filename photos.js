// Loads a photo. Your own file (localPath) wins; otherwise the named Wikimedia Commons
// file is used, with its photographer and licence shown underneath.
function loadPhoto(img, credit, localPath, file) {
  const page = 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file.replace(/ /g, '_'));
  const direct = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(file) + '?width=1280';

  function link(text) {
    credit.innerHTML = '';
    const a = document.createElement('a');
    a.href = page; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = text;
    credit.append(a);
  }
  function plain(html) {
    return new DOMParser().parseFromString(html || '', 'text/html').body.textContent.trim();
  }
  function fromCommons() {
    img.onerror = () => { img.classList.add('missing'); link('Photo did not load. Open it on Wikimedia Commons'); };
    link('Photo: Wikimedia Commons');
    const api = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*' +
      '&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1280&titles=' + encodeURIComponent('File:' + file);
    fetch(api).then(r => r.json()).then(data => {
      const info = Object.values(data.query.pages)[0].imageinfo[0];
      const meta = info.extmetadata;
      const by = plain(meta.Artist && meta.Artist.value) || 'see source';
      const licence = plain(meta.LicenseShortName && meta.LicenseShortName.value);
      link(`Photo: ${by}${licence ? ', ' + licence : ''}, via Wikimedia Commons`);
      // Animated GIFs stop moving when resized, so use the original file for those.
      img.src = /\.gif$/i.test(file) ? info.url : info.thumburl;
    }).catch(() => { img.src = direct; });
  }
  img.onerror = () => { credit.textContent = ''; fromCommons(); };
  img.onload = () => img.classList.remove('missing');
  img.src = localPath;
}
