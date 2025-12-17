// icons
import {
  QuestionOutlined,
  DashboardOutlined,
  ChromeOutlined,
  LoginOutlined,
  ProfileOutlined,
  FontSizeOutlined,
  BgColorsOutlined,
  BarcodeOutlined,
  CrownOutlined
} from '@ant-design/icons-vue';

import {
  CircleIcon,
  UsersIcon,
  GraphIcon,
  BuildingBankIcon,
  PrinterIcon,
  ChartHistogramIcon,
  MoodCogIcon,
  SettingsIcon
} from 'vue-tabler-icons';

export interface menu {
  header?: string;
  title?: string;
  icon?: object;
  to?: string;
  divider?: boolean;
  chip?: string;
  chipColor?: string;
  chipVariant?: string;
  chipIcon?: string;
  children?: menu[];
  disabled?: boolean;
  type?: string;
  subCaption?: string;
}

const sidebarItem: menu[] = [
  {
    title: 'Dashboard',
    icon: DashboardOutlined,
    to: '/dashboard'
  },
  {
    title: 'Patients',
    icon: UsersIcon,
    children: [
      { title: 'Add Patient', icon: CircleIcon, to: '/patient/form' },
      { title: 'All Patients', icon: CircleIcon, to: '/patients/list' }
    ]
  },
  {
    title: 'Doctors',
    icon: MoodCogIcon,
    children: [
      { title: 'Add Doctor', icon: CircleIcon, to: '/doctor/form' },
      { title: 'All Doctors', icon: CircleIcon, to: '/doctors/list' }
    ]
  },
  {
    title: 'Appointments',
    icon: ChartHistogramIcon,
    children: [
      { title: 'Add Appointment', icon: CircleIcon, to: '/appointment/form' },
      { title: 'All Appointments', icon: CircleIcon, to: '/appointments/list' }
    ]
  },
  {
    title: 'Room Allotments',
    icon: CrownOutlined,
    children: [
      { title: 'Add Room Allotment', icon: CircleIcon, to: '/room/allotment/form' },
      { title: 'All Rooms', icon: CircleIcon, to: '/appointments/list' }
    ]
  },
  { header: 'Authentication' },
  {
    title: 'Login',
    icon: LoginOutlined,
    to: '/login1'
  },
  {
    title: 'Register',
    icon: ProfileOutlined,
    to: '/register'
  },
  {
    title: 'Settings',
    icon: SettingsIcon,
    children: [
      { title: 'Branches', icon: UsersIcon, to: '/room/allotment/form' },
      { title: 'All Rooms', icon: UsersIcon, to: '/appointments/list' }
    ]
  },
];

export default sidebarItem;
