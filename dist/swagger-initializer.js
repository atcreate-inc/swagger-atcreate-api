window.onload = function() {
  //<editor-fold desc="Changeable Configuration Block">

  // Version registry - add new versions here (newest first)
  var versions = [
    { label: 'v2.3.0 (Current)', file: 'swagger.yaml' },
    { label: 'v2.2.1', file: 'versions/v2.2.1.yaml' },
    { label: 'v2.2.0', file: 'versions/v2.2.0.yaml' },
    { label: 'v2.1.0', file: 'versions/v2.1.0.yaml' },
    { label: 'v2.0.0', file: 'versions/v2.0.0.yaml' },
    { label: 'v1.1.0', file: 'versions/v1.1.0.yaml' }
  ];

  var isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

  // Read version from URL param or default to current
  var urlParams = new URLSearchParams(window.location.search);
  var selectedVersion = urlParams.get('version') || versions[0].file;

  // Validate the selected version exists in registry
  var validVersion = versions.some(function(v) { return v.file === selectedVersion; });
  if (!validVersion) selectedVersion = versions[0].file;

  // Initialize Swagger UI
  var config = {
    url: selectedVersion,
    dom_id: '#swagger-ui',
    deepLinking: true,
    presets: [
      SwaggerUIBundle.presets.apis,
      SwaggerUIStandalonePreset
    ],
    plugins: [
      SwaggerUIBundle.plugins.DownloadUrl
    ],
    layout: "StandaloneLayout",
    onComplete: function() {
      // Inject version selector into the Swagger topbar
      var topbar = document.querySelector('.topbar-wrapper');
      if (topbar) {
        var wrapper = document.createElement('div');
        wrapper.style.cssText = 'display:flex;align-items:center;gap:8px;margin-left:auto;padding-right:16px;';

        var label = document.createElement('span');
        label.textContent = 'Docs Version:';
        label.style.cssText = 'color:#fff;font-size:13px;font-weight:bold;white-space:nowrap;';
        wrapper.appendChild(label);

        var select = document.createElement('select');
        select.style.cssText = 'padding:3px 6px;border-radius:4px;border:1px solid #555;background:#333;color:#89bf04;font-size:13px;cursor:pointer;';
        versions.forEach(function(v) {
          var opt = document.createElement('option');
          opt.value = v.file;
          opt.textContent = v.label;
          if (v.file === selectedVersion) opt.selected = true;
          select.appendChild(opt);
        });
        select.addEventListener('change', function() {
          var params = new URLSearchParams(window.location.search);
          if (this.value === versions[0].file) {
            params.delete('version');
          } else {
            params.set('version', this.value);
          }
          var newUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
          window.location.href = newUrl;
        });
        wrapper.appendChild(select);
        topbar.appendChild(wrapper);
      }

      // Inject localhost servers when running locally
      if (isLocal) {
        var spec = window.ui.specSelectors.specJson().toJS();
        var localServers = [
          { url: 'http://localhost:3000/api/', description: 'Local Express API' },
          { url: 'http://localhost:7071/api/', description: 'Local Azure Functions API' }
        ];
        var updatedServers = localServers.concat(spec.servers || []);
        window.ui.specActions.updateJsonSpec(Object.assign({}, spec, { servers: updatedServers }));
      }
    }
  };

  window.ui = SwaggerUIBundle(config);

  //</editor-fold>
};
