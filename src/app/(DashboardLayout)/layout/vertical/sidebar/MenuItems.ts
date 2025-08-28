import { uniqueId } from "lodash";

interface MenuitemsType {
  [x: string]: any;
  id?: string;
  navlabel?: boolean;
  subheader?: string;
  title?: string;
  icon?: any;
  href?: string;
  children?: MenuitemsType[];
  chip?: string;
  chipColor?: string;
  variant?: string;
  external?: boolean;
}
import {
  IconAward,
  IconBoxMultiple,
  IconPoint,
  IconAlertCircle,
  IconNotes,
  IconCalendar,
  IconMail,
  IconTicket,
  IconEdit,
  IconGitMerge,
  IconCurrencyDollar,
  IconApps,
  IconFileDescription,
  IconFileDots,
  IconFiles,
  IconBan,
  IconStar,
  IconMoodSmile,
  IconBorderAll,
  IconBorderHorizontal,
  IconBorderInner,
  IconBorderVertical,
  IconBorderTop,
  IconUserCircle,
  IconPackage,
  IconMessage2,
  IconBasket,
  IconChartLine,
  IconChartArcs,
  IconChartCandle,
  IconChartArea,
  IconChartDots,
  IconChartDonut3,
  IconChartRadar,
  IconLogin,
  IconUserPlus,
  IconRotate,
  IconBox,
  IconShoppingCart,
  IconAperture,
  IconLayout,
  IconSettings,
  IconHelp,
  IconZoomCode,
  IconBoxAlignBottom,
  IconBoxAlignLeft,
  IconBorderStyle2,
  IconLockAccess,
  IconAppWindow,
} from "@tabler/icons-react";

const Menuitems: MenuitemsType[] = [
  {
    navlabel: true,
    subheader: "Home",
  },
    {
    id: uniqueId(),
    title: "Dashboards",
    icon: IconChartLine,
    href: "/dashboards",
    chipColor: "secondary",
  },
  {
    id: uniqueId(),
    title: "Users Management",
    icon: IconLockAccess,
    chipColor: "secondary",
    href: "/user/create-user",
  },
  {
    id: uniqueId(),
    title: "Customers",
    icon: IconUserCircle,
    href: "#",
    children: [
      {
        id: uniqueId(),
        title: "Customer Management",
        icon: IconPoint,
        href: "/customers/customer-management",
      },
      {
        id: uniqueId(),
        title: "Subscriptions",
        icon: IconPoint,
        href: "/customers/subscriptions",
      },
    ],
  },
  {
    id: uniqueId(),
    title: "Services",
    icon: IconBasket,
    href: "#",
    children: [
      {
        id: uniqueId(),
        title: "Service Packages",
        icon: IconPoint,
        href: "/services/service-packages",
      },
      {
        id: uniqueId(),
        title: "Service Addons",
        icon: IconPoint,
        href: "/services/service-addons",
      },
    ],
  },
  {
    id: uniqueId(),
    title: "Invoices",
    icon: IconNotes,
    href: "#",
    children: [
      {
        id: uniqueId(),
        title: "Invoices Management",
        icon: IconPoint,
        href: "/invoices/invoice-management",
      },
      {
        id: uniqueId(),
        title: "Invoice Setup",
        icon: IconPoint,
        href: "/invoices/invoice-setup",
      },
      {
        id: uniqueId(),
        title: "Invoice Monthly",
        icon: IconPoint,
        href: "/invoices/invoice-monthly",
      },
      {
        id: uniqueId(),
        title: "Settings Billing",
        icon: IconPoint,
        href: "/invoices/setting-billings",
      },
    ],
  },
  {
    id: uniqueId(),
    title: "Payments",
    icon: IconCurrencyDollar,
    href: "#",
    children: [
      {
        id: uniqueId(),
        title: "History Payment",
        icon: IconPoint,
        href: "/payments/histori-payment",
      },
    ],
  },


];

export default Menuitems;
