import { useState } from 'react';
import Link from 'next/link';

import { Button, Hamburger } from 'modules/ui';

import { MobileNavigation } from '../MobileNavigation';
import { navigationItems } from '../../constants';
import * as Styled from './Header.styles';

interface HeaderProps {}

export const Header = ({}: HeaderProps) => {
    const [openMenu, setOpenMenu] = useState(false);

    return (
        <Styled.Container>
            <Styled.Logo />
            <Styled.ContentContainer>
                <Styled.LinksContainer>
                    {navigationItems.map(link => (
                        <Styled.Link href={link.href} key={link.href} scroll={false}>
                            {link.title}
                        </Styled.Link>
                    ))}
                </Styled.LinksContainer>
                <a href="https://dsa.myplann.cz/login" target="_blank" rel="noreferrer">
                    <Button type="secondary">Klientské centrum</Button>
                </a>
            </Styled.ContentContainer>
            <Styled.MobileContentContainer>
                <Hamburger onClick={() => setOpenMenu(true)} />
                {openMenu && <MobileNavigation close={() => setOpenMenu(false)} />}
            </Styled.MobileContentContainer>
        </Styled.Container>
    );
};
