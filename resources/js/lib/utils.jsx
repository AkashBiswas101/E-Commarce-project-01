import React from 'react';
import * as LucideIcons from 'lucide-react';

export function createLucideIcon(iconName, className = '') {
    const IconComponent = LucideIcons[iconName];
    if (!IconComponent) {
        const FallbackIcon = LucideIcons['Folder'];
        return <FallbackIcon className={className} />;
    }
    return <IconComponent className={className} />;
}
