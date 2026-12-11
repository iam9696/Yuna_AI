# Technology: PrestaShop

Constraints for modules written for PrestaShop:
- Each hook the module uses is registered by `registerHook` inside `install()` and handled by a `hook<HookName>` method.
- Changes to behaviour go through hooks, or through Symfony service decoration in Symfony-based code; class overrides are not used.
- In SQL executed through `Db::getInstance()`, string values pass through `pSQL()` and numeric ones through an `(int)` or `(float)` cast.
- Smarty templates print each dynamic value with the `escape` modifier that fits its context, for instance `{$value|escape:'html':'UTF-8'}`.
- `ps_versions_compliancy` is set in the module constructor, with the `min` and `max` PrestaShop versions supported.
- `$this->trans()` with a `Modules.Modulename.Context` domain translates the module's strings; the legacy `$this->l()` is not used.
