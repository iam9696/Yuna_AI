# Technology: Ant Design

Constraints for interfaces built with Ant Design (antd):
- Theme customization goes through the `theme` prop of `ConfigProvider` (`token` for global tokens, `components` for per-component tokens), not through overriding the `.ant-*` class names.
- Since antd 5 there are no Less variables: nothing customizes antd through `modifyVars` or by importing antd's `.less` files.
- `message`, `notification` and `Modal` are called through `App.useApp()` under the `App` component, or through the `useMessage`, `useNotification` and `Modal.useModal` hooks, not through their static methods (`message.success`, `Modal.confirm`).
- A control inside a `Form.Item` with a `name` gets its value from the form: its starting value comes from `initialValues` or `form.setFieldsValue`, and the control sets no `value`, `defaultValue` or state of its own.
- `Table` rows have a unique key: each record of `dataSource` carries `key`, or `rowKey` names a unique field of the record.
