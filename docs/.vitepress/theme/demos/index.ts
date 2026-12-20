import PageSheetDemo from './feedback/PageSheetDemo.vue';
import ActionSheetDemo from './feedback/ActionSheetDemo.vue';
import PrivacyPopupDemo from './feedback/PrivacyPopupDemo.vue';
import ShareSheetDemo from './feedback/ShareSheetDemo.vue';
import WatermarkDemo from './display/WatermarkDemo.vue';
import FabDemo from './nav/FabDemo.vue';
import FloatingPanelDemo from './feedback/FloatingPanelDemo.vue';
import NotifyDemo from './feedback/NotifyDemo.vue';
import ResultDemo from './feedback/ResultDemo.vue';
import CodeInputDemo from './form/CodeInputDemo.vue';
import TextDemo from './basic/TextDemo.vue';
import KeyboardDemo from './form/KeyboardDemo.vue';
import AlbumDemo from './display/AlbumDemo.vue';
import ScrollListDemo from './display/ScrollListDemo.vue';
import DropdownMenuDemo from './nav/DropdownMenuDemo.vue';
import PopoverDemo from './feedback/PopoverDemo.vue';
import SwipeCellDemo from './feedback/SwipeCellDemo.vue';
import CountDownDemo from './display/CountDownDemo.vue';
import RateDemo from './form/RateDemo.vue';
import SliderDemo from './form/SliderDemo.vue';
import OverlayDemo from './feedback/OverlayDemo.vue';
import StickyDemo from './nav/StickyDemo.vue';
import GridDemo from './display/GridDemo.vue';
import CalendarDemo from './form/CalendarDemo.vue';
import PickerDemo from './form/PickerDemo.vue';
import DateTimePickerDemo from './form/DateTimePickerDemo.vue';
import CascaderDemo from './form/CascaderDemo.vue';
import StepsDemo from './nav/StepsDemo.vue';
import SideBarDemo from './nav/SideBarDemo.vue';
import IndexListDemo from './nav/IndexListDemo.vue';
import LayoutDemo from './basic/LayoutDemo.vue';
import LinkDemo from './basic/LinkDemo.vue';
import LoadMoreDemo from './status/LoadMoreDemo.vue';
import NoticeBarDemo from './feedback/NoticeBarDemo.vue';
import EmptyDemo from './status/EmptyDemo.vue';
import SkeletonDemo from './status/SkeletonDemo.vue';
import ToastDemo from './feedback/ToastDemo.vue';
import DialogDemo from './feedback/DialogDemo.vue';
import AvatarGroupDemo from './display/AvatarGroupDemo.vue';
import FormDemo from './form/FormDemo.vue';
import TransitionDemo from './basic/TransitionDemo.vue';
import type { Component } from 'vue';
import PopupDemo from './feedback/PopupDemo.vue';
import ButtonDemo from './basic/ButtonDemo.vue';
import ConfigProviderDemo from './basic/ConfigProviderDemo.vue';
import DividerDemo from './basic/DividerDemo.vue';
import IconDemo from './basic/IconDemo.vue';
import LoadingDemo from './basic/LoadingDemo.vue';
import BackTopDemo from './nav/BackTopDemo.vue';
import NavbarDemo from './nav/NavbarDemo.vue';
import SegmentedDemo from './nav/SegmentedDemo.vue';
import TabbarDemo from './nav/TabbarDemo.vue';
import TabsDemo from './nav/TabsDemo.vue';
import SwitchDemo from './form/SwitchDemo.vue';
import InputDemo from './form/InputDemo.vue';
import TextareaDemo from './form/TextareaDemo.vue';
import SearchDemo from './form/SearchDemo.vue';
import CheckboxDemo from './form/CheckboxDemo.vue';
import RadioDemo from './form/RadioDemo.vue';
import StepperDemo from './form/StepperDemo.vue';
import UploadDemo from './form/UploadDemo.vue';
import CellDemo from './display/CellDemo.vue';
import TagDemo from './display/TagDemo.vue';
import BadgeDemo from './display/BadgeDemo.vue';
import AvatarDemo from './display/AvatarDemo.vue';
import ImageDemo from './display/ImageDemo.vue';
import SwiperDemo from './display/SwiperDemo.vue';
import ProgressDemo from './display/ProgressDemo.vue';
import CollapseDemo from './display/CollapseDemo.vue';

export const DEMO_MAP: Partial<Record<string, Component>> = {
  'share-sheet': ShareSheetDemo, watermark: WatermarkDemo,
  fab: FabDemo, 'floating-panel': FloatingPanelDemo,
  notify: NotifyDemo, result: ResultDemo,
  'code-input': CodeInputDemo, text: TextDemo,
  keyboard: KeyboardDemo, album: AlbumDemo,
  'scroll-list': ScrollListDemo,
  'dropdown-menu': DropdownMenuDemo, popover: PopoverDemo, 'swipe-cell': SwipeCellDemo,
  'count-down': CountDownDemo, rate: RateDemo, slider: SliderDemo,
  overlay: OverlayDemo, sticky: StickyDemo, grid: GridDemo,
  calendar: CalendarDemo,
  picker: PickerDemo, 'date-time-picker': DateTimePickerDemo, cascader: CascaderDemo,
  steps: StepsDemo, 'side-bar': SideBarDemo, 'index-list': IndexListDemo,
  row: LayoutDemo, link: LinkDemo,
  'load-more': LoadMoreDemo,
  'config-provider': ConfigProviderDemo,
  button: ButtonDemo,
  popup: PopupDemo,
  icon: IconDemo,
  divider: DividerDemo,
  loading: LoadingDemo,
  navbar: NavbarDemo,
  tabbar: TabbarDemo,
  tabs: TabsDemo,
  segmented: SegmentedDemo,
  'back-top': BackTopDemo,
  switch: SwitchDemo,
  input: InputDemo,
  textarea: TextareaDemo,
  search: SearchDemo,
  checkbox: CheckboxDemo,
  radio: RadioDemo,
  stepper: StepperDemo,
  upload: UploadDemo,
  cell: CellDemo,
  tag: TagDemo,
  badge: BadgeDemo,
  avatar: AvatarDemo,
  image: ImageDemo,
  swiper: SwiperDemo,
  progress: ProgressDemo,
  collapse: CollapseDemo,
  transition: TransitionDemo,
  form: FormDemo,
  'avatar-group': AvatarGroupDemo,
  'page-sheet': PageSheetDemo,
  'action-sheet': ActionSheetDemo,
  'privacy-popup': PrivacyPopupDemo,
  dialog: DialogDemo,
  toast: ToastDemo,
  skeleton: SkeletonDemo,
  empty: EmptyDemo,
  'notice-bar': NoticeBarDemo,
};

// Public name used by the documentation simulator.
export const demoRegistry = DEMO_MAP;
