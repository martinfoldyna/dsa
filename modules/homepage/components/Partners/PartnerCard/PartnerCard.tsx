import * as Styled from './PartnerCard.styles';

interface PartnerCardProps {
    name: string;
    role: string;
}

export const PartnerCard = ({ name, role }: PartnerCardProps) => (
    <Styled.Card>
        <Styled.Name>{name}</Styled.Name>
        <Styled.Role>{role}</Styled.Role>
    </Styled.Card>
);
