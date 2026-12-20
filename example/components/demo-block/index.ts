Component({
  options: { styleIsolation: 'apply-shared', virtualHost: true },
  properties: {
    /** 章节编号，如 01 / 02 */
    index: { type: String, value: '' },
    /** 章节主标题 */
    title: { type: String, value: '' },
    /** 可选副说明 */
    desc: { type: String, value: '' },
    /** 首个区块可设为 true 去掉顶部大间距 */
    first: { type: Boolean, value: false },
  },
});
