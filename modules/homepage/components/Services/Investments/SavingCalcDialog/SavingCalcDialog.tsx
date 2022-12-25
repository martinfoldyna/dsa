import { BarChart, Button, Dialog, Iframe } from 'modules/ui';

export const SavingCalcDialog = () => (
    <Dialog.Root>
        <Dialog.Trigger asChild>
            <Button type="secondary" icon={<BarChart />}>
                Kalkulačka zhodnocení
            </Button>
        </Dialog.Trigger>
        <Dialog.Portal>
            <Dialog.Overlay />
            <Dialog.Content>
                <Iframe src="https://myform.cz/cy81el5ibd" />
                <Dialog.Close withConfirm />
            </Dialog.Content>
        </Dialog.Portal>
    </Dialog.Root>
);
