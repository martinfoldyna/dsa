import { Button, Calc, Dialog, Iframe } from 'modules/ui';
import config from 'config';

export const RentCalcDialog = () => (
    <Dialog.Root>
        <Dialog.Trigger asChild>
            <Button type="secondary" icon={<Calc />}>
                Kalkulačka renty
            </Button>
        </Dialog.Trigger>
        <Dialog.Portal>
            <Dialog.Overlay />
            <Dialog.Content>
                <Iframe src={config.externalLinks.rentCalc} />
                <Dialog.Close withConfirm />
            </Dialog.Content>
        </Dialog.Portal>
    </Dialog.Root>
);
