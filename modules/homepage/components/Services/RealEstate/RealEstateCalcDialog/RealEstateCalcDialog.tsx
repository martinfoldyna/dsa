import { Button, Iframe, BarChart, Dialog } from 'modules/ui';

export const RealEstateCalcDialog = () => (
    <Dialog.Root>
        <Dialog.Trigger asChild>
            <Button type="secondary" icon={<BarChart />}>
                Realitní kalkulačka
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
