import { Button, CloseIcon, Dialog } from 'modules/ui';

export default function MyComponent() {
    return (
        <div>
            <Dialog.Root>
                <Dialog.Trigger asChild>
                    <Button>Open dialog</Button>
                </Dialog.Trigger>
                <Dialog.Portal>
                    <Dialog.Overlay />
                    <Dialog.Content>
                        <iframe src="https://myform.cz/ng1la69lw8" />
                        <Dialog.Close>
                            <CloseIcon />
                        </Dialog.Close>
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>
        </div>
    );
}
