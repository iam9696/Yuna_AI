# Technology: Magento

Constraints for modules written for Magento 2 and Adobe Commerce:
- A module alters core or third-party behaviour with plugins first, then observers or `di.xml` preferences; no file under `vendor` is edited.
- Every dependency arrives by constructor injection; nothing in the module calls the `ObjectManager` itself.
- `etc/db_schema.xml`, together with `db_schema_whitelist.json`, declares tables, columns and indexes; `InstallSchema` and `UpgradeSchema` scripts are not used.
- Module data is installed or changed by `DataPatchInterface` classes; `InstallData` and `UpgradeData` scripts are not used.
- In `.phtml` templates each dynamic value passes through `$escaper` and the method matching its context: `escapeHtml`, `escapeHtmlAttr`, `escapeUrl`, `escapeJs` or `escapeCss`.
- Service contract repositories, `ProductRepositoryInterface` and its kind, load and save entities; the model's deprecated `load()` and `save()` are not called.
