# Technology: PrestaShop review

A PrestaShop module is defective when:
- it implements a hook method whose hook is not registered with `registerHook` in `install()`;
- it changes core behaviour with a class override;
- a string value reaches SQL run through `Db::getInstance()` without `pSQL()`, or a numeric one without an `(int)` or `(float)` cast;
- a Smarty template prints a dynamic value without the `escape` modifier for its context;
- the constructor does not set `ps_versions_compliancy`;
- its strings are translated with `$this->l()` instead of `$this->trans()` and a module domain.
