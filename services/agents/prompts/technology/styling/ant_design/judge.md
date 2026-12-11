# Technology: Ant Design review

An interface built with Ant Design (antd) is defective when:
- it changes the look of antd components by overriding `.ant-*` class names instead of the `theme` prop of `ConfigProvider`;
- it customizes antd through `modifyVars` or by importing antd's `.less` files;
- it opens a message, a notification or a modal through a static method (`message.success`, `Modal.confirm`) instead of `App.useApp()` or the `useMessage`, `useNotification` and `Modal.useModal` hooks;
- a control inside a `Form.Item` with a `name` sets its own `value`, `defaultValue` or state instead of taking them from `initialValues` or `form.setFieldsValue`;
- a `Table` has records without a unique `key` and no `rowKey` naming a unique field.
