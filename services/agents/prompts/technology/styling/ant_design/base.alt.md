# Technology: Ant Design

Constraints for interfaces that use Ant Design (antd):
- The look of antd is customized in the `theme` prop of `ConfigProvider` (`token` for the global tokens, `components` for those of each component); the `.ant-*` class names are not overridden.
- antd 5 and later have no Less variables: no `modifyVars`, and no import of antd's `.less` files, is used to customize it.
- Messages, notifications and modals open through `App.useApp()` under the `App` component, or through the `useMessage`, `useNotification` and `Modal.useModal` hooks; the static methods (`message.success`, `Modal.confirm`) are not called.
- The form owns the value of a control placed in a `Form.Item` with a `name`: `initialValues` or `form.setFieldsValue` gives its starting value, and the control carries no `value`, `defaultValue` or state of its own.
- Each `Table` row has a unique key, either as `key` on every `dataSource` record or as the unique field `rowKey` names.
