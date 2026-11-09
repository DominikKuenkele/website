import type { ReactElement } from 'react';
import styles from '../styles/Preview.module.scss';

interface PreviewProps {
    content: () => ReactElement
}

function Preview(props: PreviewProps) {
    return (
        <div id="preview" className={styles.preview + " column scrollable"}>
            {props.content()}
        </div>
    );
}

export default Preview;