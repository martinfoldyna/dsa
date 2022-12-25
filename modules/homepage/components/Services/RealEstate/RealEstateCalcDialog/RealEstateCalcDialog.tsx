import { Button, Iframe, Dialog, House } from 'modules/ui';

export const RealEstateCalcDialog = () => (
    <Dialog.Root>
        <Dialog.Trigger asChild>
            <Button type="secondary" icon={<House />}>
                Zadat nabídku / poptávku
            </Button>
        </Dialog.Trigger>
        <Dialog.Portal>
            <Dialog.Overlay />
            <Dialog.Content>
                <Iframe src="https://myform.cz/ng1la69lw8" />
                <Dialog.Close withConfirm />
            </Dialog.Content>
        </Dialog.Portal>
    </Dialog.Root>
);
