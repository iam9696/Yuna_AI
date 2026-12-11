# Technology: Magento

Constraints for Magento 2 and Adobe Commerce modules:
- Core and third-party behaviour is changed from a module through plugins, observers or `di.xml` preferences, preferring plugins, never by editing files under `vendor`.
- Dependencies are received through constructor injection; module code never calls the `ObjectManager` directly.
- Tables, columns and indexes are declared in `etc/db_schema.xml` with its `db_schema_whitelist.json`; no `InstallSchema` or `UpgradeSchema` script is written.
- Data the module installs or changes is applied by classes implementing `DataPatchInterface`; no `InstallData` or `UpgradeData` script is written.
- Every dynamic value in a `.phtml` template is output through `$escaper` with the method for its context: `escapeHtml`, `escapeHtmlAttr`, `escapeUrl`, `escapeJs` or `escapeCss`.
- Entities are loaded and saved through their service contract repositories, such as `ProductRepositoryInterface`, never through the deprecated `load()` and `save()` of the model.
