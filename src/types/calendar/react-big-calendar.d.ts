declare module "react-big-calendar" {
  import { ComponentType } from "react";

  export interface CalendarProps {
    localizer: any;
    events: any[];
    startAccessor?: string | ((event: any) => Date);
    endAccessor?: string | ((event: any) => Date);
    titleAccessor?: string | ((event: any) => string);
    [key: string]: any;
  }

  export const Calendar: ComponentType<CalendarProps>;
  export function momentLocalizer(momentInstance: any): any;
  export function dateFnsLocalizer(config: any): any;
}
