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
            <div>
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
            </div>
            <Styled.FooterContainer>
                <Styled.ClientCenterLink href="https://dsa.myplann.cz/login" target="_blank" rel="noreferrer">
                    <Styled.Button type="secondary">Klientské centrum</Styled.Button>
                </Styled.ClientCenterLink>
            </Styled.FooterContainer>
        </Styled.Container>
    </Portal.Root>
);
