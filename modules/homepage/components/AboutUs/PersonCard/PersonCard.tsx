import * as Styled from './PersonCard.styles';
import type { StaticImageData } from 'next/image';
import Link from 'next/link';

interface PersonCardProps {
    imageSrc: StaticImageData;
    name: string;
    role: string;
    linkedInHref: string;
}

export const PersonCard = ({ imageSrc, role, name, linkedInHref }: PersonCardProps) => {
    return (
        <Styled.Card>
            <Styled.Image src={imageSrc} alt={name} />
            <div>
                <Styled.Name>{name}</Styled.Name>
                <Styled.Role>{role}</Styled.Role>
                <Link href={linkedInHref}>
                    <Styled.LinkedInIcon />
                </Link>
            </div>
        </Styled.Card>
    );
};
