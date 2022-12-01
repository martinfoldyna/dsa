import * as Styled from './DialogClose.styles';
import { CloseIcon } from '../../Icon';
import { AlertDialog } from '../../AlertDialog';
import { Button } from '../../Button';
import { DialogClose as RadixDialogClose } from '@radix-ui/react-dialog';
import { useState } from 'react';

interface DialogCloseProps {
    withConfirm: boolean;
}

export const DialogClose = ({ withConfirm }: DialogCloseProps) => {
    const [initiateClose, setInitiateClose] = useState(false);

    if (!withConfirm)
        return (
            <RadixDialogClose asChild>
                <Styled.Close>
                    <CloseIcon />
                </Styled.Close>
            </RadixDialogClose>
        );

    return (
        <AlertDialog.Root>
            <AlertDialog.Trigger asChild>
                {!initiateClose && (
                    <Styled.Close onClick={() => setInitiateClose(true)}>
                        <CloseIcon />
                    </Styled.Close>
                )}
            </AlertDialog.Trigger>
            <AlertDialog.Portal>
                <AlertDialog.Overlay />
                <AlertDialog.Content>
                    <Styled.ContentContainer>
                        <Styled.Title>Opravdu si přejete ukončit kalkulačku?</Styled.Title>
                        <Styled.Text>Veškeré Vámi zadané informace nebudou uloženy.</Styled.Text>
                        <Styled.ButtonsContainer>
                            <AlertDialog.Cancel asChild>
                                <Button type="secondary" onClick={() => setInitiateClose(false)}>
                                    Zpět na kalkulačku
                                </Button>
                            </AlertDialog.Cancel>
                            <AlertDialog.Action asChild>
                                <RadixDialogClose asChild>
                                    <Button type="primary" onClick={() => setInitiateClose(false)}>
                                        Ukončit
                                    </Button>
                                </RadixDialogClose>
                            </AlertDialog.Action>
                        </Styled.ButtonsContainer>
                    </Styled.ContentContainer>
                </AlertDialog.Content>
            </AlertDialog.Portal>
        </AlertDialog.Root>
    );
};
