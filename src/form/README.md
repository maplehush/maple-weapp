# Form 表单

用于数据录入与规则校验，配合 `<m-form-item>` 管理字段标签、必填标识、校验提示与统一提交。

## 引入

```json
{
  "usingComponents": {
    "m-form": "maple-weapp/form/index",
    "m-form-item": "maple-weapp/form-item/index",
    "m-input": "maple-weapp/input/index",
    "m-button": "maple-weapp/button/index"
  }
}
```

## 代码演示

### 基础校验表单

通过 `model` 与 `rules` 绑定表单数据与校验规则，调用 `validate()` 触发全量校验。

```xml
<m-form
  id="demoForm"
  model="{{formData}}"
  rules="{{rules}}"
>
  <m-form-item
    label="用户名"
    name="username"
    required="{{true}}"
  >
    <m-input
      value="{{formData.username}}"
      data-field="username"
      placeholder="请输入用户名"
      bind:change="onFieldChange"
    />
  </m-form-item>
  <m-form-item
    label="手机号"
    name="phone"
    required="{{true}}"
  >
    <m-input
      value="{{formData.phone}}"
      data-field="phone"
      type="number"
      placeholder="请输入 11 位手机号"
      bind:change="onFieldChange"
    />
  </m-form-item>
</m-form>

<m-button
  color="primary"
  block="{{true}}"
  bind:click="onSubmit"
>
  提交表单
</m-button>
```

```ts
import type { MFormRules } from 'maple-weapp/form/types';
const rules: MFormRules = { username: [{ required:true,message:'请输入用户名' }], phone:[{required:true,message:'请输入手机号'},{pattern:/^1\d{10}$/,message:'请输入正确的 11 位手机号'}] };
Page({
  data: { formData:{username:'',phone:''}, rules },
  onFieldChange(e:WechatMiniprogram.CustomEvent<{value:string}>) { const field=String(e.currentTarget.dataset.field); this.setData({['formData.'+field]:e.detail.value}); },
  async onSubmit() { const result=await this.selectComponent('#demoForm')?.validate(); if(result?.valid)wx.showToast({title:'表单校验通过',icon:'success'}); },
});
```

## API

### 属性（Props）

| 属性           | 类型       | 默认值   | 说明                  |
| -------------- | ---------- | -------- | --------------------- |
| model          | Object     | {}       | 字段值对象            |
| rules          | MFormRules | {}       | 字段校验规则          |
| layout         | String     | vertical | vertical / horizontal |
| label-width    | String     | 160rpx   | 水平布局标题宽度      |
| label-align    | String     | left     | left / right          |
| colon          | Boolean    | false    | 标题末尾显示冒号      |
| shake-on-error | Boolean    | false    | 校验失败抖动          |
| custom-style   | String     | 空字符串 | 根节点样式            |

### 事件（Events）

| 事件     | detail            | 说明           |
| -------- | ----------------- | -------------- |
| validate | { valid, errors } | 全表单校验完成 |

### 方法（Methods）

| 方法                  | 返回值                     | 说明                       |
| --------------------- | -------------------------- | -------------------------- |
| validate()            | Promise<{ valid, errors }> | 校验全部已关联字段         |
| validateField(name)   | Promise<MFormValidateError | null>                      | 校验指定字段 |
| clearValidate(names?) | void                       | 清空指定字段或全部字段错误 |

### External Classes

| 类名    | 说明       |
| ------- | ---------- |
| m-class | 表单根节点 |

默认插槽用于放置 FormItem，布局和规则会通过 relations 同步给表单项。

FormItem 的 shake-on-error 为 null 时继承整表设置，true / false 可以独立开启或关闭。

### 增量校验与配置

保留默认 vertical 布局、colon、shakeOnError，以及 validateField(name) 返回错误对象或 null 的现有接口。
新增 disabled=false、readonly=false、border=true、requiredMark=true、scrollToError=true；labelWidth 支持数字或带单位值。
FormItem 新增 rules（与表单规则合并）、labelWidth（独立覆盖）、extra。required 会参与校验；空白字符串视为空值。全局正则不会因 lastIndex 产生交替结果；异步异常转为校验失败，旧请求不会覆盖新校验或清空操作。
clearValidate 支持不传、单个字段字符串或字段数组。首次错误按当前页面滚动偏移定位；scroll-view 内请关闭 scrollToError 并自行定位。
validateRules 可从 maple-weapp/form/validator 导入，支持数字范围、字符串/数组长度、正则、自定义异步规则。
disabled / readonly 同步到 FormItem 并限制触摸交互；原生输入框的焦点、键盘及语义禁用需同时将同一状态绑定至插槽内控件的 disabled / readonly 属性。组件无法改写任意插槽子节点的属性。


展台使用一张完整受控表单覆盖 Input、CodeInput、Switch、Radio、Checkbox、Stepper、Rate、Slider、Picker、DateTimePicker、Cascader、Upload、Textarea 共 13 类控件。布局与禁用可切换；禁用同时绑定到各子控件并关闭选择器。附件使用 add/remove 事件维护本地文件列表，不向服务器上传；清除错误保留值，重置恢复默认值。


### 使用说明

姓名填「已存在」可体验本地异步业务校验，不发起网络请求。修改字段、重置、清除错误、禁用或卸载会使旧结果失效。内容槽使用 min-width:0 和 overflow:hidden，防止横向控件撑开布局。

通过 relations 关联 FormItem，支持 vertical / horizontal 布局和异步校验。向 model 传入字段对象，向 rules 传入 MFormRules 规则对象。

支持 required、min、max、pattern 与自定义 validator。min/max 对字符串和数组检查长度，对数值检查大小。validator 可返回 boolean、错误字符串或 Promise，异常按校验失败处理。

通过 selectComponent 获取实例，调用 validate() 返回 { valid, errors } 并触发 validate 事件。validateField(name) 校验单个字段，clearValidate(names?) 清除提示。默认 shake-on-error 为 false，显式开启后提供轻微原生抖动。

layout 默认 vertical，label-width 默认 160rpx，label-align 默认 left，colon 默认 false。使用 JSON 注册 maple-weapp/form/index 与 maple-weapp/form-item/index。

### 组件行为说明

展台按四组组织：01 基础输入与异步校验、02 开关与点选控件、03 弹层选择与上传、04 布局方向与全局禁用。01–03 共享受控模型，04 提供精简联动预览，验证码使用 size=small。
