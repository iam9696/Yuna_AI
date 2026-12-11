# Technology: Magento review

A Magento 2 or Adobe Commerce module is defective when:
- it changes behaviour by editing files under `vendor`, or uses a preference where a plugin does the job;
- a class calls the `ObjectManager` directly instead of receiving its dependencies through the constructor;
- it creates or changes database structure with `InstallSchema` or `UpgradeSchema`, or ships `db_schema.xml` without its whitelist;
- it installs or changes data with `InstallData` or `UpgradeData` instead of a data patch;
- a `.phtml` template outputs a dynamic value without the `$escaper` method for its context;
- it loads or saves an entity with the model's `load()` or `save()` instead of its repository.
