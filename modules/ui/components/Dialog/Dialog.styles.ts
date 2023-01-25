import { styled } from 'stitches.config';

import * as RadixDialog from '@radix-ui/react-dialog';
import { DialogClose } from './DialogClose';

export * from '@radix-ui/react-dialog';

export const Overlay = styled(RadixDialog.Overlay, {
    backgroundColor: '$dialogBackdrop',
    position: 'fixed',
    inset: 0,
    zIndex: '$modal',
});

export const Content = styled(RadixDialog.Content, {
    backgroundColor: '$white',
    position: 'fixed',
    inset: 0,
    minHeight: '100vh',
    zIndex: '$modal',

    '@md': {
        backgroundColor: '$white',
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',

        width: '100%',
        maxWidth: 700,
        minHeight: '$dialogTabletHeight',
        height: '$dialogTabletHeight',
    },
});

export const Close = DialogClose;
