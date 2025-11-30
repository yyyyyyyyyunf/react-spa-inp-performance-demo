import { Badge } from "@fe/widgets/badge";
import { Button } from "@fe/widgets/button";
import { SidebarHeading } from "@fe/widgets/sidebar/navigation-items";
import { Tooltip } from "@fe/widgets/tooltip";
import { BellIcon } from "@fe/icons/bell-icon";
import { ProductLogo } from "@fe/icons/logos/product-logo";
import { Link } from "@fe/utils/link";

export const PrimarySidebarHeading = () => {
  return (
    <SidebarHeading
      before={
        <Link href="/login">
          <ProductLogo className="w-8 h-8" />
        </Link>
      }
      after={
        <Tooltip text="通知" position="right">
          <Button
            appearance="text"
            className="px-0 w-16 sm:w-12 h-16 sm:h-12 relative"
          >
            <Badge
              size="xsmall"
              className="absolute top-2 right-2 sm:top-1 sm:right-1"
            />

            <BellIcon className="w-10 h-10 sm:w-8 sm:h-8 text-blinkGray700" />
          </Button>
        </Tooltip>
      }
    >
      <span className="font-medium text-xl">TaskFlow</span>
    </SidebarHeading>
  );
};

