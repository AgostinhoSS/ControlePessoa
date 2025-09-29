/* eslint-disable */
import { FuseNavigationItem } from '@fuse/components/navigation';

export const menuAdmin: FuseNavigationItem[] = [
    {
        id: 'dashboard',
        title: 'Dashboard',
        type: 'basic',
        icon: 'mat_solid:dashboard',
        link: 'admin/dashboard'
    },
    {
        id: 'cadastros',
        title: 'Cadastros',
        tooltip: 'Cadastros',
        type: 'aside',
        icon: 'mat_outline:playlist_add',
        children: [
            {
                id: 'pessoa',
                title: 'Pessoas',
                type: 'basic',
                icon: 'mat_outline:person',
                link: 'admin/cadastro/pessoa'
            }
        ]
    },
];
