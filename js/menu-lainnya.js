const btnMenuLainnya   = document.getElementById('btnMenuLainnya');
const overlayLainnya   = document.getElementById('lainnyaOverlay');
const panelLainnya     = document.getElementById('panelLainnya');
const btnCloseLainnya  = document.getElementById('closeLainnya');

if (btnMenuLainnya) {
  btnMenuLainnya.onclick = () => {
    overlayLainnya.classList.remove('hidden');
    panelLainnya.classList.remove('hidden');
  };
}

function closeLainnyaPanel(){
  overlayLainnya.classList.add('hidden');
  panelLainnya.classList.add('hidden');
}

overlayLainnya.onclick  = closeLainnyaPanel;
closeLainnya.onclick = closeLainnyaPanel;

const btnMenuDownload = document.getElementById("btnMenuDownload");
const panelMenuDownload = document.getElementById("panelMenuDownload");
const btnBackToDownload = document.getElementById("btnBackToDownload");
const listDownload = document.getElementById("listDownload");

if (btnMenuDownload) {
  btnMenuDownload.onclick = () => {
    panelLainnya.classList.add("hidden");
    panelMenuDownload.classList.remove("hidden");
listDownload.innerHTML = `
<div class="download-file >
  <div class="">
    <h4>Aplikasi</h4>
    <ul>
      <li>
        <a href="" target="_blank">Digital Falak 168</a> 
      </li>
      <li>
        <a href="" target="_blank">F169</a>
      </li>
    </ul>
  </div>
  <div class="download-file">
    <h4>PDF</h4>
    <ul>
      <li>
        <a href="" target="_blank">Belum ada</a>
      </li>
    </ul>
  </div>
  <div class="download-file">
    <h4>Excel</h4>
    <ul>
      <li>
        <a href="" target="_blank">Belum ada</a>
      </li>
    </ul>
  </div>
</div>

`;
    
  };
}

if (btnBackToDownload) {
  btnBackToDownload.onclick = () => {
    panelLainnya.classList.remove("hidden");
    panelMenuDownload.classList.add("hidden");
  };
}
