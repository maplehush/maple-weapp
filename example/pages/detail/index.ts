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

const ICON_DEMO_LIST = [
  'chevron-left',
  'chevron-right',
  'arrow-down',
  'search',
  'heart',
  'download',
  'copy',
  'share-2',
  'trash-2',
  'refresh-cw',
  'sun',
  'moon',
  'sparkles',
  'check',
  'x',
  'loader-circle',
];

Page({
  _loadingTimer: null as ReturnType<typeof setTimeout> | null,

  data: {
    transitionVisible: true,
    transitionName: 'fade-up' as MTransitionName,
    transitionNames: [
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
    overlayBlur: true,
    pageSheetVisible: false,
    uploadFiles: [] as UploadFileItem[],
    uploadStatusFiles: [
      {
        url: '/assets/images/share-cover.png',
        status: 'uploading',
        message: '上传中',
      },
      {
        url: '/assets/images/stroll-fab.png',
        status: 'failed',
        message: '上传失败',
      },
    ] as UploadFileItem[],
    swiperList: [
      {
        url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
        title: '京都街景',
      },
      {
        url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        title: '山间云雾',
      },
      {
        url: 'https://images.unsplash.com/photo-1507371341162-763b5e419408?auto=format&fit=crop&w=800&q=80',
        title: '林间风光',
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
    invalidImageUrl: 'data:image/png;base64,invalid',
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

    icons: ICON_DEMO_LIST,
    btnLoading: false,
    switchVal: true,
    skeletonLoading: true,
    tabValue: 'all',
    tabOptions: [
      { value: 'all', label: '全部' },
      { value: 'wallpaper', label: '精选壁纸' },
      { value: 'travel', label: '旅行足迹' },
      { value: 'minimal', label: '极简美学' },
    ],
    segValue: 'cloud',
    segOptions: [
      { value: 'cloud', label: '云端展厅' },
      { value: 'lab', label: '原生实验室' },
    ],
    popupVisible: false,
    popupPlacement: 'bottom' as 'bottom' | 'center',
    loadMoreStatus: 'loading' as 'idle' | 'loading' | 'nomore' | 'error',
    demoImageUrl:
      'https://images.unsplash.com/photo-1507371341162-763b5e419408?auto=format&fit=crop&w=800&q=80',
  },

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

  onTransitionVisibleChange(
    e: WechatMiniprogram.CustomEvent<{ value: boolean }>,
  ) {
    this.setData({ transitionVisible: e.detail.value });
  },
  onTransitionNameChange(e: WechatMiniprogram.BaseEvent) {
    this.setData({
      transitionName: e.currentTarget.dataset.name as MTransitionName,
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

  onToggleSkeleton(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
    this.setData({ skeletonLoading: e.detail.value });
  },

  onTabChange(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ tabValue: e.detail.value });
  },

  onSegChange(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ segValue: e.detail.value });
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

  onShowToast(e: WechatMiniprogram.BaseEvent) {
    const type = e.currentTarget.dataset.type as 'info' | 'success' | 'error';
    if (type === 'success') Toast.success('演示：操作成功');
    else if (type === 'error') Toast.error('网络开小差了，请重试');
    else Toast.info('这是一条毛玻璃轻提示');
  },

  onOpenPopup(e: WechatMiniprogram.BaseEvent) {
    const placement =
      (e.currentTarget.dataset.placement as 'bottom' | 'center') || 'bottom';
    this.setData({ popupPlacement: placement, popupVisible: true });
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
