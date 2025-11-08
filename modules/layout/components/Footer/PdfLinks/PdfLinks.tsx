import * as Styled from './PdfLinks.styles';
import { File } from 'modules/ui';

const pdfLinks = [
    {
        title: 'Zásady ochrany osobních údajů',
        filename: 'Zásady ochrany osobních údajů.pdf',
    },
    {
        title: 'Informace pro spotřebitele',
        filename: 'Informace pro spotřebitele.pdf',
    },
    {
        title: 'AML - právní informace',
        filename: 'AML - právní informace.pdf',
    },
    {
        title: 'Reklamační řád',
        filename: 'Reklamační řád.pdf',
    },
    {
        title: 'Formulář pro uplatnění reklamace',
        filename: 'Formulář pro uplatnění reklamace.pdf',
    },
    {
        title: 'Formulář pro odstoupení od smlouvy',
        filename: 'Formulář pro odstoupení od smlouvy.pdf',
    },
    {
        title: 'Odvolání souhlasu se zpracováním osobních údajů',
        filename: 'Odvolání souhlasu se zpracováním osobních údajů.pdf',
    },
];

export const PdfLinks = () => (
    <Styled.Container>
        <Styled.LinksList>
            {pdfLinks.map((link, index) => (
                <Styled.LinkItem key={index}>
                    <Styled.Link href={`/pdfs/${encodeURIComponent(link.filename)}`} target="_blank" rel="noopener noreferrer">
                        <Styled.IconWrapper>
                            <File />
                        </Styled.IconWrapper>
                        {link.title}
                    </Styled.Link>
                </Styled.LinkItem>
            ))}
        </Styled.LinksList>
    </Styled.Container>
);

