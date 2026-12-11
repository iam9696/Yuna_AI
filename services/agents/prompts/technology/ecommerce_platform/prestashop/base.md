# Technology: PrestaShop

Constraints for PrestaShop modules:
- A module registers every hook it uses with `registerHook` in its `install()` method and implements it as a `hook<HookName>` method.
- Behaviour is changed through hooks, or through Symfony service decoration where the code is Symfony-based, never with class overrides.
- Every value placed in SQL run through `Db::getInstance()` is escaped with `pSQL()` when it is a string and cast with `(int)` or `(float)` when it is a number.
- Every dynamic value in a Smarty template is output with the `escape` modifier for its context, such as `{$value|escape:'html':'UTF-8'}`.
- The module constructor sets `ps_versions_compliancy` with the `min` and `max` PrestaShop versions it supports.
- Module strings are translated with `$this->trans()` and a domain of the form `Modules.Modulename.Context`, not with the legacy `$this->l()`.
