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
};
