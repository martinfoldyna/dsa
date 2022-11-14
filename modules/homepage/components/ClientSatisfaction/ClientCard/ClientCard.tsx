import * as Styled from './ClientCard.styles';
import { Typography } from 'modules/ui';

interface ClientCardProps {
    name: string;
    message: string;
}

export const ClientCard = ({ name, message }: ClientCardProps) => (
    <Styled.Card>
        <Styled.QuoteMarkIcon />
        <Styled.Name>{name}</Styled.Name>
        <Typography lineHeight="xLarge">{message}</Typography>
    </Styled.Card>
);
