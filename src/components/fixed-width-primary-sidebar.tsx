import { PrimarySidebar } from "@fe/widgets/sidebar/sidebar-layouts";
import { PrimarySidebarBottomGroup } from "@fe/components/primary-sidebar-bottom-group";
import { PrimarySidebarHeading } from "@fe/components/primary-sidebar-heading";
import { PrimarySidebarPrimaryGroup } from "@fe/components/primary-sidebar-primary-group";
import { PrimarySidebarSecondaryGroup } from "@fe/components/primary-sidebar-secondary-group";

export const FixedWidthPrimarySidebar = () => {
  return (
    <PrimarySidebar>
      <PrimarySidebarHeading />

      <PrimarySidebarPrimaryGroup />

      <PrimarySidebarSecondaryGroup />

      <div className="flex-grow" />

      <PrimarySidebarBottomGroup />
    </PrimarySidebar>
  );
};

