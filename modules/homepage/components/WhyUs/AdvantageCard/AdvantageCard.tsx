import * as Styled from './AdvantageCard.styles';
import type { ReactNode } from 'react';

interface AdvantageCardProps {
    icon: ReactNode;
    title: string;
    description: string;
}

export const AdvantageCard = ({ icon, title, description }: AdvantageCardProps) => {
    return (
        <Styled.Card>
            <Styled.IconContainer>
                <Styled.IconContent>{icon}</Styled.IconContent>
            </Styled.IconContainer>
            <Styled.Title>{title}</Styled.Title>
            <Styled.Description>{description}</Styled.Description>
        </Styled.Card>
    );
};
