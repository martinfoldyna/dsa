import { useState } from 'react';
import Link from 'next/link';

import { Button, Hamburger } from 'modules/ui';
import config from 'config';

import { MobileNavigation } from '../MobileNavigation';
import { navigationItems } from '../../constants';
import * as Styled from './Header.styles';

interface HeaderProps {}

const scrollIntoViewBlock: Record<string, ScrollLogicalPosition> = {
    [config.sections.services]: 'start',
};

export const Header = ({}: HeaderProps) => {
    const [openMenu, setOpenMenu] = useState(false);

    function scrollToSection(href: string) {
        const id = href.replace('#', '');
        const element = document.getElementById(id);

        if (element) {
            element.scrollIntoView({
                block: 'center',
            });
        }
    }

    return (
        <Styled.Container id={config.sections.top}>
            <Link href={config.sections.top}>
                <Styled.Logo />
            </Link>
            <Styled.ContentContainer>
                <Styled.LinksContainer>
                    {navigationItems.map(link => (
                        <Styled.Link
                            href={link.href}
                            key={link.href}
                            scroll={false}
                            onClick={e => {
                                e.preventDefault();
                                scrollToSection(link.href);
                            }}
                        >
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
