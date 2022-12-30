import * as Portal from '@radix-ui/react-portal';
import { Fragment } from 'react';

import { CloseIcon } from 'modules/ui';

import { navigationItems } from '../../constants';
import * as Styled from './MobileNavigation.styles';
import { Poppins } from '@next/font/google';

interface MobileNavigationProps {
    close: () => void;
}

const poppins = Poppins({ weight: '400', subsets: ['latin'] });

export const MobileNavigation = ({ close }: MobileNavigationProps) => (
    <Portal.Root>
        <Styled.Container className={poppins.className}>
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
