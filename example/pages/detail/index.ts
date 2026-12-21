import { DEMO_ASSETS, DEMO_SCENES, DEMO_INVALID_IMAGE, DEMO_EMPTY_IMAGE, DEMO_RESULT_IMAGE } from '../../utils/demo-assets';
import {choiceDemoData,choiceDemoMethods} from './choice-demo';
import { sideDemoMethods } from './side-demo';
import { RESULT_PRESETS, INDEX_GROUPS, SIDE_CATEGORIES } from '../shared/experience';
import { formDemoData, formDemoMethods, disposeFormDemo } from './form-demo';
import { Notify } from 'maple-weapp';
import { ICON_GROUPS } from 'maple-weapp';
import { createCountdown, type CountdownController } from 'maple-weapp';
import {
  type MTransitionName,
  Dialog,
  type SwiperItem,
  Toast,
  type UploadFileItem,
} from 'maple-weapp';
import { findComponentById } from '../shared/registry';
import {
  getPreviewTheme,
  getThemeVars,
  syncNativeChrome,
} from '../../utils/theme';




Page({
  ...choiceDemoMethods,
  onProviderMode() { this.setData({theme: this.data.theme === 'dark' ? 'light' : 'dark'}); },
  onProviderColor() { this.setData({themeVars: {...this.data.themeVars, '--m-primary-color': '#7c3aed'}}); },
  onProviderOpen() { this.setData({providerPopup: true}); },
  onProviderVisible(e: WechatMiniprogram.CustomEvent<{visible:boolean}>) { this.setData({providerPopup: e.detail.visible}); },
  onProviderClose() { this.setData({providerPopup: false}); },
  onCodeSize(e:WechatMiniprogram.CustomEvent<{value:string}>){this.setData({codeSize:e.detail.value});},
  onCodeCustomSize(e:WechatMiniprogram.CustomEvent<{value:boolean}>){this.setData({codeCustomSize:e.detail.value});},
  ...sideDemoMethods,
  onReady(){this.setupSideDemo();},
  onResize(){this.setupSideDemo();},
  ...formDemoMethods,
  onCascadeTheme(e:WechatMiniprogram.CustomEvent<{value:boolean}>){this.setData({cascadeStep:e.detail.value});},
  onShareOpen(e:WechatMiniprogram.TouchEvent){this.setData({shareSheetVisible:true,shareMulti:e.currentTarget.dataset.multi===true || e.currentTarget.dataset.multi==='true'});},
  onShareVisible(e:WechatMiniprogram.CustomEvent<{visible:boolean}>){this.setData({shareSheetVisible:e.detail.visible});},
  onShareSelect(e:WechatMiniprogram.CustomEvent<{option:{name:string;openType?:string}}>){if(e.detail.option.openType!=='share')Toast.info(`选择：${e.detail.option.name}`);},
  onShareAppMessage(){return {title:'Maple 组件分享演示',path:'/pages/index/index'};},
  onWatermarkOption(e:WechatMiniprogram.CustomEvent<{value:boolean}>){const key=e.currentTarget.dataset.name;if(['watermarkMulti','watermarkFull','watermarkImage'].includes(key))this.setData({[key]:e.detail.value});},
  onWatermarkRotate(e:WechatMiniprogram.CustomEvent<{value:number}>){this.setData({watermarkRotate:e.detail.value});},
  onWatermarkTap(){Toast.info('水印不遮挡点击');},
  onWatermarkError(e:WechatMiniprogram.CustomEvent<{code:string}>){this.setData({watermarkError:e.detail.code});},

  onFabOption(e:WechatMiniprogram.CustomEvent<{value:boolean}>) { const name=e.currentTarget.dataset.name; if(['fabDraggable','fabMagnetic','fabPill'].includes(name))this.setData({[name]:e.detail.value}); },
  onFabSelect(e:WechatMiniprogram.CustomEvent<{action:{text:string}}>) {Toast.info(e.detail.action.text);},
  onFabClick(){Toast.info('点击悬浮按钮');},
  onFabDrag(e:WechatMiniprogram.CustomEvent<{x:number;y:number;side:string}>) {this.setData({fabPosition:`${Math.round(e.detail.x)}, ${Math.round(e.detail.y)} · ${e.detail.side}`});},
  onPanelHeight(e:WechatMiniprogram.CustomEvent<{height:number}>) {this.setData({panelHeight:e.detail.height});},
  onPanelSet(e:WechatMiniprogram.TouchEvent) {this.selectComponent('#demo-floating-panel')?.setHeight(Number(e.currentTarget.dataset.height));},
  onPanelContent(e:WechatMiniprogram.CustomEvent<{value:boolean}>) {this.setData({panelContentDraggable:e.detail.value});},

  onFormDisabled(e:WechatMiniprogram.CustomEvent<{value:boolean}>) { this.setData({formDisabled:e.detail.value}); },
  onNotifyTap(e: WechatMiniprogram.TouchEvent) { Notify.show({message:'这是一条消息通知',type:e.currentTarget.dataset.type,duration:this.data.notifyPersistent ? 0 : this.data.notifyDuration,closable:true,context:this}); },
  onNotifyPersistent(e:WechatMiniprogram.CustomEvent<{value:boolean}>) { this.setData({notifyPersistent:e.detail.value}); },
  onResultStatus(e:WechatMiniprogram.TouchEvent){const preset=RESULT_PRESETS.find(item=>item.value===e.currentTarget.dataset.status);if(preset)this.setData({resultCurrent:preset});},
  onResultCustom(e:WechatMiniprogram.CustomEvent<{value:boolean}>){this.setData({resultCustomIcon:e.detail.value});},
  onResultPrimary() { Toast.info('主要操作'); },
  onResultSecondary() { Toast.info('返回'); },

  onCodeInputChange(e:WechatMiniprogram.CustomEvent<{value:string}>){const key=e.currentTarget.dataset.codeKey;if(['codeValue','codeCustomValue'].includes(key))this.setData({[key]:e.detail.value});},
  onCodeComplete(){Toast.show({context:this,message:'输入完成'});},
  onCodeError(){this.setData({codeStatus:this.data.codeStatus==='error'?'default':'error'});},
  onCustomCodeFocus(){this.setData({codeKeyboardVisible:true});},
  onCustomCodeVisible(e:WechatMiniprogram.CustomEvent<{visible:boolean}>){this.setData({codeKeyboardVisible:e.detail.visible});if(!e.detail.visible)this.selectComponent('#custom-code')?.blur();},

  onKeyboardOpen(){this.setData({keyboardVisible:true});},
  onKeyboardChange(e:WechatMiniprogram.CustomEvent<{value:string}>){this.setData({keyboardValue:e.detail.value});},
  onKeyboardVisible(e:WechatMiniprogram.CustomEvent<{visible:boolean}>){this.setData({keyboardVisible:e.detail.visible});},
  onKeyboardConfirm(e:WechatMiniprogram.CustomEvent<{value:string}>){Toast.show({context:this,message:'确认：'+e.detail.value});},
  onKeyboardOverlay(e:WechatMiniprogram.CustomEvent<{value:boolean}>){this.setData({keyboardOverlay:e.detail.value});},

  onReachBottom(){Toast.show({context:this,message:'已到达底部'});},
  onReachRight(){Toast.show({context:this,message:'已到达右侧'});},
  onPagingListScene(e:WechatMiniprogram.BaseEvent){const scene=e.currentTarget.dataset.scene;if(['viewport','embedded','states','header-offset'].includes(scene))wx.navigateTo({url:`/pages/paging-list/${scene}/index`});},
  onDropdownValue(e: WechatMiniprogram.CustomEvent<{value:string|number}>) { const key=e.currentTarget.dataset.key; if(['dropdownCategory','dropdownSort'].includes(key))this.setData({[key]:e.detail.value}); },
  onDropdownFilter(e: WechatMiniprogram.CustomEvent<{value:boolean}>) { const key=e.currentTarget.dataset.key;if(['dropdownStock','dropdownFree'].includes(key))this.setData({[key]:e.detail.value}); },
  onDropdownReset(){this.setData({dropdownStock:false,dropdownFree:false});},
  onDropdownConfirm(){this.selectComponent('#dropdown-demo')?.close();Toast.show({context:this,message:'筛选已应用'});},
  onPopoverVisible(e:WechatMiniprogram.CustomEvent<{visible:boolean}>){const key=e.currentTarget.dataset.key;if(['popoverDark','popoverLight','popoverMenu'].includes(key))this.setData({[key]:e.detail.visible});},
  onPopoverAction(e:WechatMiniprogram.CustomEvent<{action:{text:string}}>){Toast.show({context:this,message:e.detail.action.text});},
  onSwipeClick(e:WechatMiniprogram.CustomEvent<{position:string}>){Toast.show({context:this,message:e.detail.position==='left'?'已收藏':e.detail.position==='right'?'已删除':'点击主体'});},
  async onSwipeAsync(e:WechatMiniprogram.CustomEvent<{position:string}>){if(e.detail.position==='right'){const confirmed=await Dialog.confirm({context:this,title:'确认删除',content:'删除后不可恢复，是否继续？',confirmTheme:'danger'});if(confirmed){this.selectComponent('#swipe-async')?.close();this.setData({swipeDeleted:true});}}else this.selectComponent('#swipe-async')?.close();},

  onCountCommand(e:WechatMiniprogram.BaseEvent){const method=e.currentTarget.dataset.method;if(['start','pause','reset'].includes(method)){const counter=this.selectComponent('#demo-count-down');counter?.[method]?.();}},
  onRateChange(e:WechatMiniprogram.CustomEvent<{value:number}>){this.setData({rateValue:e.detail.value});},
  onSliderChange(e:WechatMiniprogram.CustomEvent<{value:number|number[]}>){const key=e.currentTarget.dataset.key;if(['sliderValue','sliderStep','sliderRange'].includes(key))this.setData({[key]:e.detail.value});},

  onDemoNavHeight(e:WechatMiniprogram.CustomEvent<{height:number}>){this.setData({stickyOffset:e.detail.height});},
  onOverlayDemo(e:WechatMiniprogram.BaseEvent){this.setData({overlayDemoVisible:true,overlayDemoBlur:e.currentTarget.dataset.blur===true});},
  onOverlayDemoClose(){this.setData({overlayDemoVisible:false});},
  onStickyChange(e:WechatMiniprogram.CustomEvent<{fixed:boolean}>){this.setData({stickyFixed:e.detail.fixed});},
  onGridItem(e:WechatMiniprogram.CustomEvent<{text:string}>){Toast.show({context:this,message:'点击 '+e.detail.text});},
  onPopupConfirm(){Toast.show({context:this,message:'已确认操作'});this.onClosePopup();},

  onCalendarOpen(e:WechatMiniprogram.BaseEvent){ const type=e.currentTarget.dataset.type; if(['single','multiple','range'].includes(type))this.setData({calendarMode:type,calendarVisible:true}); },
  onCalendarVisible(e:WechatMiniprogram.CustomEvent<{visible:boolean}>){this.setData({calendarVisible:e.detail.visible});},
  onCalendarConfirm(e:WechatMiniprogram.CustomEvent<{value:number|number[];formatted:string|string[]}>){const type=this.data.calendarMode;this.setData({['calendarValues.'+type]:e.detail.value,calendarResult:Array.isArray(e.detail.formatted)?e.detail.formatted.join(' / '):e.detail.formatted});},
  onCalendarInline(e:WechatMiniprogram.CustomEvent<{value:number;formatted:string}>){this.setData({calendarInlineValue:e.detail.value,calendarInlineLabel:e.detail.formatted});},

  onOpenSelector(e: WechatMiniprogram.BaseEvent) { const key=e.currentTarget.dataset.key; if(key==='multiPickerVisible') { const province=this.data.multiValue[0]; this.setData({multiColumns:[[{label:'浙江',value:'zj'},{label:'江苏',value:'js'}],province==='zj'?[{label:'杭州',value:'hz'},{label:'宁波',value:'nb'}]:[{label:'南京',value:'nj'},{label:'苏州',value:'sz'}]]}); } if(['pickerVisible','multiPickerVisible','datePickerVisible','cascaderVisible'].includes(key))this.setData({[key]:true}); },
  onSelectorVisible(e: WechatMiniprogram.CustomEvent<{visible:boolean}>) { const key=e.currentTarget.dataset.key; if(['pickerVisible','multiPickerVisible','datePickerVisible','cascaderVisible'].includes(key))this.setData({[key]:e.detail.visible}); },
  onPickerConfirm(e: WechatMiniprogram.CustomEvent<{value:Array<string|number>;label:string[]}>) { this.setData({pickerValue:e.detail.value,pickerLabel:e.detail.label.join(' / ')}); },
  onMultiPick(e: WechatMiniprogram.CustomEvent<{value:string[];column:number}>) { if(e.detail.column===0) { const province=e.detail.value[0]; this.setData({multiColumns:[[{label:'浙江',value:'zj'},{label:'江苏',value:'js'}],province==='zj'?[{label:'杭州',value:'hz'},{label:'宁波',value:'nb'}]:[{label:'南京',value:'nj'},{label:'苏州',value:'sz'}]]}); } },
  onMultiConfirm(e: WechatMiniprogram.CustomEvent<{value:string[];label:string[]}>) { this.setData({multiValue:e.detail.value,multiLabel:e.detail.label.join(' / ')}); },
  onDateMode(e: WechatMiniprogram.BaseEvent) { this.setData({dateMode:e.currentTarget.dataset.mode,dateValue:'',datePickerVisible:true}); },
  onDateConfirm(e: WechatMiniprogram.CustomEvent<{value:string}>) { this.setData({dateValue:e.detail.value}); },
  onCascaderFinish(e: WechatMiniprogram.CustomEvent<{value:string[];label:string[]}>) { this.setData({cascaderValue:e.detail.value,cascaderLabel:e.detail.label.join(' / ')}); },

  onStepsChange(e: WechatMiniprogram.CustomEvent<{ current: number }>) { this.setData({ stepCurrent: e.detail.current }); },
  onStepError() { this.setData({ stepStatus: this.data.stepStatus === 'error' ? 'process' : 'error' }); },


  onTbChange(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    const key = e.currentTarget.dataset.key;
    if (['tb1', 'tb2', 'tb3', 'tb4'].includes(key)) this.setData({ [key]: e.detail.value });
  },
  onDemoHome() { Toast.show({ context: this, message: '触发首页事件' }); },
  onPageScroll(e: { scrollTop: number }) {
    if (this.data.comp === 'back-top') {
      const wasVisible = this.data.pageScrollTop >= 240;
      if (wasVisible !== (e.scrollTop >= 240)) this.setData({ pageScrollTop: e.scrollTop });
    }
  },
  onAvatarMore(e: WechatMiniprogram.CustomEvent<{ count: number }>) {
    Toast.show({ context: this, message: `还有 ${e.detail.count} 位成员` });
  },
  _loadingTimer: null as ReturnType<typeof setTimeout> | null,

  _countdown: null as CountdownController | null,
  onCodeChange(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ code: e.detail.value });
  },
  onSendCode() {
    if (this._countdown?.isRunning()) return;
    this._countdown ??= createCountdown({
      duration: 59,
      onTick: (countdown) => this.setData({ countdown }),
    });
    this._countdown.start();
  },
  clearCodeTimer() {
    this._countdown?.stop();
  },
  onFormShake(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
    this.setData({ formShake: e.detail.value });
  },
  onPasswordShake(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
    this.setData({ passwordShake: e.detail.value ? true : null });
  },
  onLoginFieldChange(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    const field = e.currentTarget.dataset.field;
    if (field === 'username' || field === 'password')
      this.setData({ [`loginForm.${field}`]: e.detail.value });
  },
  async onLoginSubmit() {
    if(this.data.formDisabled)return;
    const form = this.selectComponent('#login-form');
    if (!form) return;
    const result = await form.validate();
    Toast.show({
      context: this,
      message: result.valid ? '校验通过' : '请修正表单',
    });
  },
  onLoginReset() {
    this.setData({ loginForm: { username: '', password: '' } });
    this.selectComponent('#login-form')?.clearValidate();
  },
  onFormLayout() {
    this.setData({
      formLayout:
        this.data.formLayout === 'vertical' ? 'horizontal' : 'vertical',
    });
  },
  onAvatarDirection() {
    this.setData({
      avatarCascading:
        this.data.avatarCascading === 'left-up' ? 'right-up' : 'left-up',
    });
  },
  onAvatarMaxChange(e: WechatMiniprogram.CustomEvent<{ value: number }>) {
    this.setData({ avatarMax: e.detail.value });
  },
  onIncrease() {
    this.setData({ progressVal: Math.min(100, this.data.progressVal + 10) });
  },
  onDecrease() {
    this.setData({ progressVal: Math.max(0, this.data.progressVal - 10) });
  },
  onResetPct() {
    this.setData({ progressVal: 68 });
  },
  onSeg2(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ seg2: e.detail.value });
  },
  onSeg3(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ seg3: e.detail.value });
  },
  onSeg4(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ seg4: e.detail.value });
  },
  onBtShape(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ btShapeIdx: e.detail.value });
  },
  onBtTheme(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ btThemeIdx: e.detail.value });
  },
  onBtTrans(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ btTransIdx: e.detail.value });
  },
  onBtScroll(e: WechatMiniprogram.ScrollViewScroll) {
    this.setData({ btScrollTop: e.detail.scrollTop });
  },
  onBtBackToTop() {
    // Sync the controlled value to the actual offset before requesting zero again.
    this.setData({ btTargetTop: this.data.btScrollTop }, () => {
      this.setData({ btTargetTop: 0 });
    });
  },
  onSkToggle(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
    this.setData({ skLoading: e.detail.value });
  },
  onSkAnim(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ skAnimIdx: e.detail.value });
  },
  onEmptyPreset(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ emptyPresetIdx: e.detail.value });
  },
  onNoticeTap() {
    Toast.info({ context: this, title: '已触发通告栏操作' });
  },
  onToastTopInfo() {
    Toast.info({ context: this, title: '这是一条常规提示' });
  },
  onToastTopSuccess() {
    Toast.success({ context: this, title: '操作成功' });
  },
  onToastTopWarning() {
    Toast.warning({ context: this, title: '请检查输入内容' });
  },
  onToastTopError() {
    Toast.error({ context: this, title: '操作失败，请重试' });
  },
  onToastCenterText() {
    Toast.show({
      context: this,
      title: '操作已完成',
      position: 'center',
      icon: '',
    });
  },
  onToastCenterSuccess() {
    Toast.success({ context: this, title: '操作成功', position: 'center' });
  },
  onToastCenterLoading() {
    Toast.loading({ context: this, title: '加载中…', duration: 1500 });
  },
  onToastTopDark() {
    Toast.info({ context: this, title: '顶部深色磨砂', surface: 'dark' });
  },
  onToastCenterLight() {
    Toast.success({
      context: this,
      title: '居中纯净白卡',
      position: 'center',
      surface: 'light',
    });
  },
  onToastCustomStyle() {
    Toast.show({
      context: this,
      title: '自定义主题色',
      icon: '',
      customStyle:
        '--m-toast-bg: var(--m-primary-color); --m-toast-color: #fff; --m-toast-radius: 20rpx;',
    });
  },

  data: {
    ...choiceDemoData,codeSize:'medium',codeCustomSize:false,codeSizes:[{label:'小',value:'small'},{label:'中',value:'medium'},{label:'大',value:'large'}],
    sideCategories:SIDE_CATEGORIES,resultPresets:RESULT_PRESETS,resultCurrent:RESULT_PRESETS[0],resultCustomIcon:false,customEmptyImage:DEMO_EMPTY_IMAGE,customResultImage:DEMO_RESULT_IMAGE,resultCustomImage:false,
    indexGroups:INDEX_GROUPS,
    ...formDemoData,
    cascadeStep:false,
    notifyDuration:2500,notifyDurations:['1000ms','2500ms','5000ms'],
    shareSheetVisible:false,shareMulti:false,
    sharePrimary:[{name:'微信好友',icon:'message-circle',openType:'share',color:'#fff',bgColor:'#07c160'},{name:'复制链接',icon:'link',value:'copy'},{name:'保存图片',icon:'download',value:'save'},{name:'图片图标',icon:DEMO_SCENES[1],value:'image'},{name:'暂不可用',icon:'share-2',disabled:true}],
    shareSecondary:[{name:'收藏',icon:'heart',value:'favorite'},{name:'更多',icon:'ellipsis',value:'more'}],
    watermarkMulti:false,watermarkFull:false,watermarkImage:false,watermarkRotate:-22,watermarkError:'',

    fabDraggable:true, fabMagnetic:true, fabPill:false, fabTheme:'primary', fabThemes:['primary','default','dark'], fabPosition:'拖动按钮查看坐标',
    fabActions:[{icon:'plus',text:'新建',value:'new'},{icon:'heart',text:'收藏',value:'favorite'},{icon:'x',text:'不可用',disabled:true}],
    panelHeight:120,panelContentDraggable:false,panelAnchors:[120,360,580],
    formDisabled:false, notifyPersistent:false, resultStatus:'success', resultStatuses:['success','error','warning','info','waiting'],
    codeValue:'',codeCustomValue:'',codeLength:6,codeLengths:[4,6,8],codeVariant:'outlined',codeVariants:['outlined','filled','underline'],codeFormatter:'upper',codeFormatters:['none','upper','lower','number','alphanumeric'],codeStatus:'default',codeKeyboardVisible:false,
    textTypes:['default','primary','secondary','muted','success','warning','danger'],longText:'这是一段用于展示多行省略效果的文本，图标与文字保持同行对齐，并支持深浅色主题切换。'.repeat(3),

    keyboardVisible:false,keyboardValue:'',keyboardType:'number',keyboardLayout:'compact',keyboardTypes:['number','digit','idcard','plate','random'],keyboardLayouts:['compact','standard'],keyboardOverlay:false,
    albumSingle: [{ url: DEMO_ASSETS.cover, thumb: DEMO_ASSETS.cover }],
    albumFour: DEMO_ASSETS.albumFour.map(url => ({ url, thumb: url })),
    albumNine: DEMO_ASSETS.albumMany.slice(0, 9).map(url => ({ url, thumb: url })),
    albumTwelve: DEMO_ASSETS.albumMany.map(url => ({ url, thumb: url })),

    providerPopup: false,
    verticalItems: Array.from({length: 12}, (_, id) => ({id, title: `列表项目 ${id + 1}`, desc: '默认纵向滚动，底部无指示条'})),
    horizontalCards: ['🍎','🍊','🍋','🍇','🍓','🍒'].map((emoji,id)=>({id,emoji,name:`水果 ${id+1}`})),
    horizontalTags: ['推荐','数码','家居','运动','美食','旅行','阅读'],
    pagingListDemos:[
      {id:'viewport',title:'全屏三段式',desc:'固定头尾与独立列表视口'},
      {id:'embedded',title:'多 Tab 独立滚动',desc:'切换 Tab 保留滚动位置'},
      {id:'states',title:'七态演练',desc:'骨架、空态、错误与分页重试'},
      {id:'header-offset',title:'毛玻璃透底顶栏',desc:'顶栏下方悬浮刷新胶囊'},
    ],
    dropdownCategory:'all',dropdownSort:0,dropdownStock:false,dropdownFree:false,
    dropdownCategories:[{label:'全部商品',value:'all'},{label:'数码',value:'digital'},{label:'服饰',value:'clothes'},{label:'暂未开放',value:'disabled',disabled:true}],
    dropdownSorts:[{label:'默认排序',value:0},{label:'价格升序',value:1},{label:'销量优先',value:2}],
    popoverDark:false,popoverLight:false,popoverMenu:false,popoverPlacement:'top',
    popoverPlacements:['top','top-start','top-end','bottom','bottom-start','bottom-end','left','left-start','left-end','right','right-start','right-end'],
    popoverActions:[{text:'收藏',icon:'heart',value:'favorite'},{text:'分享',icon:'share-2',value:'share'},{text:'禁用操作',icon:'lock',disabled:true}],swipeDeleted:false,

    countTime: 61000,rateValue:2.5,rateTexts:['极差','失望','一般','满意','惊喜'],sliderValue:30,sliderStep:20,sliderRange:[20,70],

    stickyOffset:88,
    overlayDemoVisible:false,overlayDemoBlur:false,stickyFixed:false,
    layerLongList:Array.from({length:24},(_,i)=>i+1),
    gridItems:[{icon:'house',text:'首页'},{icon:'compass',text:'发现'},{icon:'message-circle',text:'消息'},{icon:'user',text:'我的'}],
    popupTitle:'',popupCancel:'',popupConfirm:'',popupPoster:false,
    popupDirections:['top','left','center','bottom','right'],

    calendarVisible:false,calendarMode:'single',calendarResult:'尚未选择',calendarValues:{single:'2024-02-29' as string|number|number[],multiple:[] as number[],range:[] as number[]},calendarInlineValue:'2024-02-29' as string|number,calendarInlineLabel:'2024-02-29',calendarMarks:{'2024-02-10':{bottom:'休',disabled:true},'2024-02-14':{bottom:'¥399'},'2024-02-29':{bottom:'闰日'}},

    pickerVisible:false,multiPickerVisible:false,datePickerVisible:false,cascaderVisible:false,
    pickerValue:['hz'] as Array<string | number>,pickerLabel:'杭州', cityColumns:[{label:'杭州',value:'hz'},{label:'上海',value:'sh'},{label:'不可选',value:'off',disabled:true}],
    multiValue:['zj','hz'],multiLabel:'浙江 / 杭州',multiColumns:[[{label:'浙江',value:'zj'},{label:'江苏',value:'js'}],[{label:'杭州',value:'hz'},{label:'宁波',value:'nb'}]],
    dateMode:'date',dateValue:'2024-02-29', dateModes:['date','year-month','time','datetime'],
    cascaderValue:[] as string[],cascaderLabel:'请选择省市区',cascaderOptions:[{label:'浙江',value:'zj',children:[{label:'杭州',value:'hz',children:[{label:'西湖区',value:'xh'},{label:'滨江区',value:'bj'}]},{label:'宁波',value:'nb',children:[{label:'海曙区',value:'hs'}]}]},{label:'江苏',value:'js',children:[{label:'南京',value:'nj',children:[{label:'玄武区',value:'xw'}]}]}],

    stepCurrent: 1, stepStatus: 'process', sideValue: 0, sideTarget: '',
    sideGroups: ['热门推荐', '数码产品', '生活好物', '精选专题'],
    cityGroups: [
      { index: 'A', cities: ['安庆', '安阳', '鞍山', '安康'] },
      { index: 'B', cities: ['北京', '保定', '包头', '蚌埠'] },
      { index: 'C', cities: ['成都', '长沙', '重庆', '常州'] },
      { index: 'D', cities: ['大连', '东莞', '德州', '丹东'] },
      { index: 'E', cities: ['鄂州', '恩施', '鄂尔多斯'] },
      { index: 'F', cities: ['福州', '佛山', '阜阳', '抚顺'] },
      { index: 'G', cities: ['广州', '桂林', '贵阳', '赣州'] },
    ],
    cityLetters: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],

    tb1: 'home', tb2: 'home', tb3: 'grid', tb4: 'home',
    formShake: false,
    passwordShake: null as boolean | null,
    imgList: [...DEMO_SCENES],
    seg2: '0',
    seg3: '0',
    seg4: '0',
    seg2Options: [
      {
        value: '0',
        label: '云端展厅',
      },
      {
        value: '1',
        label: '原生实验室',
      },
    ],
    seg3Options: [
      {
        value: '0',
        label: '日视图',
      },
      {
        value: '1',
        label: '周视图',
      },
      {
        value: '2',
        label: '月视图',
      },
    ],
    seg4Options: [
      {
        value: '0',
        label: '全部',
      },
      {
        value: '1',
        label: '待处理',
      },
      {
        value: '2',
        label: '进行中',
      },
      {
        value: '3',
        label: '已完成',
      },
    ],
    segSizeOptions: [
      {
        value: '0',
        label: '选项 A',
      },
      {
        value: '1',
        label: '选项 B',
      },
      {
        value: '2',
        label: '选项 C',
      },
    ],
    btShapeIdx: '0',
    btThemeIdx: '0',
    pageScrollTop: 0,
    pageList: Array.from({ length: 20 }, (_, i) => i + 1),
    customEmptyImg: DEMO_EMPTY_IMAGE,
    btTransIdx: '0',
    btTargetTop: 0,
    btScrollTop: 0,
    btList: [
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
      22, 23, 24, 25, 26, 27, 28, 29, 30,
    ],
    btShapeOptions: [
      {
        value: '0',
        label: '圆形',
      },
      {
        value: '1',
        label: '胶囊',
      },
    ],
    btThemeOptions: [
      {
        value: '0',
        label: '主色',
      },
      {
        value: '1',
        label: '白卡',
      },
    ],
    btTransitions: ['zoom', 'fade-up', 'slide-right', 'fade'],
    btTransitionOptions: [
      {
        value: '0',
        label: 'zoom',
      },
      {
        value: '1',
        label: 'fade-up',
      },
      {
        value: '2',
        label: 'slide-right',
      },
      {
        value: '3',
        label: 'fade',
      },
    ],
    skLoading: true,
    skAnimIdx: '0',
    skAnims: ['shimmer', 'pulse', 'none'],
    skAnimOptions: [
      {
        value: '0',
        label: 'shimmer 扫光',
      },
      {
        value: '1',
        label: 'pulse 呼吸',
      },
      {
        value: '2',
        label: 'none 静态',
      },
    ],
    emptyPresetIdx: '0',
    emptyPresets: ['default', 'search', 'network', 'error'],
    emptyPresetOptions: [
      {
        value: '0',
        label: '空数据',
      },
      {
        value: '1',
        label: '无搜索',
      },
      {
        value: '2',
        label: '断网',
      },
      {
        value: '3',
        label: '加载失败',
      },
    ],
    code: '',
    countdown: 0,
    loginForm: { username: '', password: '' },
    loginRules: {
      username: [
        { required: true, message: '请输入用户名' },
        { min: 3, message: '用户名至少 3 位' },
        { pattern: /^[a-zA-Z0-9_]+$/, message: '用户名仅支持字母、数字和下划线' },
      ],
      password: [
        { required: true, message: '请输入密码' },
        { min: 6, message: '密码至少 6 位' },
      ],
    },
    formLayout: 'vertical',
    avatarMax: 3,
    avatarCascading: 'right-up',
    buttonVariants: ['solid', 'outlined', 'dashed', 'filled', 'text'],
    buttonColors: ['primary', 'danger', 'success', 'default'],
    buttonSizes: ['small', 'medium', 'large'],
    inputVariants: ['outlined', 'filled', 'borderless', 'underlined'],

    trVisible: true,
    trName: 'fade-up' as MTransitionName,
    trNames: [
      'fade',
      'fade-up',
      'fade-down',
      'zoom',
      'dialog-bounce',
      'slide-up',
      'slide-down',
      'slide-left',
      'slide-right',
    ],
    overlayBlur: false,
    pageSheetHandle: true,
    pageSheetVisible: false,
    uploadFiles: DEMO_ASSETS.uploadFiles.map(file => ({ ...file })) as UploadFileItem[],
    uploadStatusFiles: [
      {
        url: DEMO_ASSETS.cover,
        status: 'uploading',
        message: '上传中',
      },
      {
        url: DEMO_SCENES[1],
        status: 'failed',
        message: '上传失败',
      },
    ] as UploadFileItem[],
    swiperList: [
      {
        url: DEMO_SCENES[0],
        title: '山野风光',
      },
      {
        url: DEMO_SCENES[1],
        title: '山间云雾',
      },
      {
        url: DEMO_SCENES[2],
        title: '海岸风光',
      },
    ] as SwiperItem[],
    progressVal: 68,
    collapseVal: ['1'],
    accordionVal: '1',
    stepperVal: 2,
    privacyVisible: false,
    textareaVal: '',
    actionSheetVisible: false,
    actionSheetItems: [
      { label: '保存到系统相册', subname: '4K 无损原图', value: 'save' },
      { label: '分享给微信好友', value: 'share' },
      { label: '暂不可用', value: 'disabled', disabled: true },
      { label: '移出收藏夹', value: 'delete', danger: true },
    ],
    inputVal: '',
    searchVal: '',
    agreeChecked: true,
    checkboxGroupVal: ['maple', 'sakura'],
    radioVal: 'light',
    tagVisible: true,
    imageError: false,
    invalidImageUrl: DEMO_INVALID_IMAGE,
    demoIconSvg:
      'data:image/svg+xml,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#000" d="m12 2 3 6 7 1-5 5 1 8-6-4-6 4 1-8-5-5 7-1z"/></svg>',
      ),
    comp: 'button',
    title: '组件预览',
    tag: '',
    desc: '',
    theme: 'light' as 'light' | 'dark',
    themeVars: {} as Record<string, string>,

    iconGroups: ICON_GROUPS,
    btnLoading: false,
    switchVal: true,
    tabValue: 'all',
    tabOptions: [
      { value: 'all', label: '全部' },
      { value: 'wallpaper', label: '精选壁纸' },
      { value: 'travel', label: '旅行足迹' },
      { value: 'minimal', label: '极简美学' },
    ],
    popupVisible: false,
    popupPlacement: 'bottom' as 'bottom' | 'center' | 'top' | 'left' | 'right',
    loadMoreStatus: 'loading' as 'idle' | 'loading' | 'nomore' | 'error',
    demoImageUrl: DEMO_ASSETS.cover,
    demoAvatarUrl: DEMO_ASSETS.avatar1,
    demoAvatarUrl2: DEMO_ASSETS.avatar2,
    demoWatermarkUrl: DEMO_SCENES[1],
  },

  onPageSheetHandle(e: WechatMiniprogram.CustomEvent<{value:boolean}>) { this.setData({pageSheetHandle:e.detail.value}); },
  onResultImage(e: WechatMiniprogram.CustomEvent<{value:boolean}>) { this.setData({resultCustomImage:e.detail.value}); },
  onPageSheetOpen() {
    this.setData({ pageSheetVisible: true });
  },
  onPageSheetClose() {
    this.setData({ pageSheetVisible: false });
  },
  onUploadAdd(e: WechatMiniprogram.CustomEvent<{ files: UploadFileItem[] }>) {
    this.setData({
      uploadFiles: [...this.data.uploadFiles, ...e.detail.files],
    });
  },
  onUploadRemove(e: WechatMiniprogram.CustomEvent<{ index: number }>) {
    this.setData({
      uploadFiles: this.data.uploadFiles.filter(
        (_, index) => index !== e.detail.index,
      ),
    });
  },
  onUploadStatusRemove(e: WechatMiniprogram.CustomEvent<{ index: number }>) {
    this.setData({ uploadStatusFiles: this.data.uploadStatusFiles.filter((_, index) => index !== e.detail.index) });
  },
  onUploadRetry(e: WechatMiniprogram.CustomEvent<{ index: number }>) {
    const index = e.detail.index;
    const file = this.data.uploadStatusFiles[index];
    if (file?.status !== 'failed') return;
    this.setData({ uploadStatusFiles: this.data.uploadStatusFiles.map((item, i) => i === index ? { ...item, status: 'done' as const, message: '' } : item) });
    Toast.success({ context: this, message: '模拟重试成功，实际项目请接入上传接口' });
  },
  onUploadOversize() {
    Toast.warning({ context: this, message: '单张图片不能超过 5 MB' });
  },
  onUploadError() {
    Toast.warning({ context: this, message: '无法选择图片，请检查微信权限' });
  },
  onStepperChange(e: WechatMiniprogram.CustomEvent<{ value: number }>) {
    this.setData({ stepperVal: e.detail.value });
  },
  onCollapseChange(e: WechatMiniprogram.CustomEvent<{ value: string[] }>) {
    this.setData({ collapseVal: e.detail.value });
  },
  onAccordionChange(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ accordionVal: e.detail.value });
  },
  onPrivacyOpen() {
    this.setData({ privacyVisible: true });
  },
  onPrivacyClose() {
    this.setData({ privacyVisible: false });
  },
  onLoad(query: Record<string, string | undefined>) {
    const comp = findComponentById(query.comp || '')?.id || 'button';
    const info = findComponentById(comp);
    this.setData({
      comp,
      title: info?.name || '组件预览',
      tag: info?.tag || '',
      desc: info?.desc || '',
    });
  },

  onOverlayBlurChange(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
    this.setData({ overlayBlur: e.detail.value });
  },

  _replayTimer: null as ReturnType<typeof setTimeout> | null,
  _replayGeneration: 0,
  _detailDetached: false,
  onTrToggle(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
    this.clearReplayTimer();
    this.setData({ trVisible: e.detail.value });
  },
  clearReplayTimer() {
    this._replayGeneration++;
    if (this._replayTimer !== null) clearTimeout(this._replayTimer);
    this._replayTimer = null;
  },
  onTrPick(e: WechatMiniprogram.BaseEvent) {
    const name = e.currentTarget.dataset.name as MTransitionName;
    if (!this.data.trNames.includes(name)) return;
    this.clearReplayTimer();
    const generation = this._replayGeneration;
    this.setData({ trVisible: false, trName: name }, () => {
      if (this._detailDetached || generation !== this._replayGeneration) return;
      this._replayTimer = setTimeout(() => {
        this._replayTimer = null;
        if (this._detailDetached || generation !== this._replayGeneration)
          return;
        this.setData({ trVisible: true });
      }, 320);
    });
  },
  onShow() {
    const { mode, primaryKey } = getPreviewTheme();
    syncNativeChrome(mode);
    this.setData({
      theme: mode,
      themeVars: getThemeVars(primaryKey),
    });
  },

  onUnload() {
    disposeFormDemo(this);
    this.cleanupSideDemo();
    this._detailDetached = true;
    this.clearReplayTimer();
    Toast.hide({ context: this });
    this.clearCodeTimer();
    if (this._loadingTimer) {
      clearTimeout(this._loadingTimer);
      this._loadingTimer = null;
    }
  },

  onCloseTag() {
    this.setData({ tagVisible: false });
  },

  onToggleImageError() {
    this.setData({ imageError: !this.data.imageError });
  },

  onRestoreTag() {
    this.setData({ tagVisible: true });
  },

  onNoticeLink() {
    Toast.info('已触发通告栏跳转事件');
  },

  onTextareaChange(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ textareaVal: e.detail.value });
  },
  onOpenActionSheet() {
    this.setData({ actionSheetVisible: true });
  },
  onCloseActionSheet() {
    this.setData({ actionSheetVisible: false });
  },
  onSelectActionSheet(
    e: WechatMiniprogram.CustomEvent<{ item: { label: string } }>,
  ) {
    Toast.info(`选择了：${e.detail.item.label}`);
  },

  onInputChange(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ inputVal: e.detail.value });
  },
  onSearchChange(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ searchVal: e.detail.value });
  },
  onSearchConfirm(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    Toast.info(`搜索：${e.detail.value || '空'}`);
  },
  onSearchCancel() {
    this.setData({ searchVal: '' });
    Toast.info('已触发取消事件');
  },
  onAgreeChange(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
    this.setData({ agreeChecked: e.detail.value });
  },
  onCheckboxGroupChange(e: WechatMiniprogram.CustomEvent<{ value: string[] }>) {
    this.setData({ checkboxGroupVal: e.detail.value });
  },
  onRadioChange(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ radioVal: e.detail.value });
  },

  onButtonTap(e: WechatMiniprogram.BaseEvent) {
    const label = (e.currentTarget.dataset.label as string) || '按钮';
    Toast.info(`点击了「${label}」`);
  },

  onTriggerBtnLoading() {
    if (this.data.btnLoading) return;
    this.setData({ btnLoading: true });
    this._loadingTimer = setTimeout(() => {
      this.setData({ btnLoading: false });
      this._loadingTimer = null;
    }, 1800);
  },

  onCopyIconName(e: WechatMiniprogram.BaseEvent) {
    const name = e.currentTarget.dataset.name as string;
    if (!name) return;
    Toast.info(`图标名：${name}`);
  },

  onSwitchChange(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
    this.setData({ switchVal: e.detail.value });
  },

  onTabChange(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ tabValue: e.detail.value });
  },

  onOpenDialog(e: WechatMiniprogram.BaseEvent) {
    const danger = e.currentTarget.dataset.danger === '1';
    void Dialog.confirm({
      context: this,
      title: danger ? '清空浏览足迹' : '确认切换主题',
      content: danger
        ? '此弹窗仅演示危险确认交互，不会清空任何浏览记录。'
        : '此弹窗仅演示确认交互，不会修改业务主题。',
      confirmText: danger ? '确认清空' : '立即切换',
      confirmTheme: danger ? 'danger' : 'primary',
    }).then((ok) => {
      if (ok) Toast.success('已确认');
    });
  },

  onOpenPopup(e: WechatMiniprogram.BaseEvent) {
    const placement=(e.currentTarget.dataset.placement || 'bottom') as 'bottom'|'center'|'top'|'left'|'right';
    const application=e.currentTarget.dataset.application;
    this.setData({popupPlacement:placement,popupVisible:true,popupTitle:application==='actions'?'内置操作栏':'',popupCancel:application==='actions'?'取消':'',popupConfirm:application==='actions'?'确定':'',popupPoster:application==='poster'});
  },

  onClosePopup() {
    this.setData({ popupVisible: false });
  },

  onChangeLoadMore(e: WechatMiniprogram.BaseEvent) {
    const status = e.currentTarget.dataset.status as
      'idle' | 'loading' | 'nomore' | 'error';
    this.setData({ loadMoreStatus: status });
  },

  onRetryLoadMore() {
    this.setData({ loadMoreStatus: 'loading' });
  },

  onEmptyAction() {
    Toast.info('触发了操作按钮');
  },
});
