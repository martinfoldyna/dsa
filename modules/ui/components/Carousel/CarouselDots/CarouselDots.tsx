import * as Styled from './CarouselDots.styles';

interface CarouselDotsProps {
    length: number;
    selectedIndex: number;
    onClick?: (index: number) => void;
}

export const CarouselDots = ({ length, selectedIndex, onClick }: CarouselDotsProps) => {
    const dots = new Array(length).fill('');

    return (
        <Styled.Container>
            {dots.map((_, index) => (
                <Styled.Dot
                    key={index}
                    state={selectedIndex === index ? 'selected' : 'default'}
                    onClick={() => onClick?.(index)}
                />
            ))}
        </Styled.Container>
    );
};
