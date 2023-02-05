import { BarChart, Button, Dialog, Iframe } from 'modules/ui';
import config from 'config';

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
                <Iframe src={config.externalLinks.savingsCalc} />
                <Dialog.Close withConfirm />
            </Dialog.Content>
        </Dialog.Portal>
    </Dialog.Root>
);
