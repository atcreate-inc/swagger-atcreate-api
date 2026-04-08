window.onload = function() {
  //<editor-fold desc="Changeable Configuration Block">

  var isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

  var config = {
    url: "swagger.yaml",
    dom_id: '#swagger-ui',
    deepLinking: true,
    presets: [
      SwaggerUIBundle.presets.apis,
      SwaggerUIStandalonePreset
    ],
    plugins: [
      SwaggerUIBundle.plugins.DownloadUrl
    ],
    layout: "StandaloneLayout"
  };

  if (isLocal) {
    config.onComplete = function() {
      var spec = window.ui.specSelectors.specJson().toJS();
      var localServers = [
        { url: 'http://localhost:3000/api/', description: 'Local Express API' },
        { url: 'http://localhost:7071/api/', description: 'Local Azure Functions API' }
      ];
      var updatedServers = localServers.concat(spec.servers || []);
      window.ui.specActions.updateJsonSpec(Object.assign({}, spec, { servers: updatedServers }));
    };
  }

  window.ui = SwaggerUIBundle(config);

  //</editor-fold>
};
