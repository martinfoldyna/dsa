import * as RadixAlertDialog from '@radix-ui/react-alert-dialog';

import { styled } from 'stitches.config';

export * from '@radix-ui/react-alert-dialog';

export const Overlay = styled(RadixAlertDialog.Overlay, {
    position: 'fixed',
    inset: 0,
    zIndex: '$modal',
});

export const Content = styled(RadixAlertDialog.Content, {
    backgroundColor: '$white',
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    minHeight: '100vh',
    zIndex: '$modal',

    '@md': {
        maxWidth: 700,
        minHeight: '$dialogTabletHeight',
    },
});
