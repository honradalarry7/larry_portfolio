// Portfolio copy of the churn dashboard controller.
// The original calls the Flask API (/api/summary, /api/customers, /api/models);
// here the same responses are read once from data.json and filtered/paged in the browser.
angular.module('churnApp', []).controller('DashboardCtrl', ['$http', function ($http) {
  var vm = this;
  var all = [];
  var SIZE = 15;
  vm.summary = { totals: {}, bands: [], contracts: [] };
  vm.models = {};
  vm.customers = [];
  vm.filter = 'high';
  vm.page = 1;
  vm.pages = 1;

  vm.band = function (name) {
    return vm.summary.bands.filter(function (b) { return b.band === name; })[0] || {};
  };

  vm.go = function (page) {
    var rows = vm.filter ? all.filter(function (c) { return c.risk_band === vm.filter; }) : all;
    vm.pages = Math.max(Math.ceil(rows.length / SIZE), 1);
    vm.page = Math.min(Math.max(page, 1), vm.pages);
    vm.customers = rows.slice((vm.page - 1) * SIZE, vm.page * SIZE);
  };

  vm.setBand = function (band) {
    vm.filter = band;
    vm.go(1);
  };

  $http.get('data.json').then(function (res) {
    vm.summary = res.data.summary;
    vm.models = res.data.models;
    all = res.data.customers;   // already sorted by churn probability, highest first
    vm.go(1);
  }, function () {
    vm.error = 'Could not load data.json.';
  });
}]);
