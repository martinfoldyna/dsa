import { Button, Dialog, House } from 'modules/ui';

import * as Styled from './MortgageCalcDialog.styles';

export const MortgageCalcDialog = () => (
    <Dialog.Root>
        <Dialog.Trigger asChild>
            <Button type="secondary" icon={<House />}>
                Hypoteční kalkulačka
            </Button>
        </Dialog.Trigger>
        <Dialog.Portal>
            <Dialog.Overlay />
            <Dialog.Content>
                <Styled.Iframe src="https://myform.cz/reagjgolxy" />
                <Dialog.Close withConfirm />
            </Dialog.Content>
        </Dialog.Portal>
    </Dialog.Root>
);
