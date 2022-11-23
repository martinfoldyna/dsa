import * as Portal from '@radix-ui/react-portal';
import { Fragment } from 'react';

import { Button, CloseIcon } from 'modules/ui';

import { navigationItems } from '../../constants';
import * as Styled from './MobileNavigation.styles';
import Link from 'next/link';

interface MobileNavigationProps {
    close: () => void;
}

export const MobileNavigation = ({ close }: MobileNavigationProps) => (
    <Portal.Root>
        <Styled.Container>
            <Styled.Header>
                <Styled.Logo currentColor />
                <CloseIcon onClick={close} />
            </Styled.Header>
            <Styled.Separator />
            <Styled.LinksContainer>
                {navigationItems.map(item => (
                    <Fragment key={item.href}>
                        <Styled.Link href={item.href} onClick={close}>
                            {item.title}
                        </Styled.Link>
                        <Styled.Separator />
                    </Fragment>
                ))}
            </Styled.LinksContainer>
            {/* TODO: Fix me */}
            <Link href="#">
                <Button type="secondary">Klientské centrum</Button>
            </Link>
        </Styled.Container>
    </Portal.Root>
);
