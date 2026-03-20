import { createPortal } from 'react-dom';

const Overlay = ({ children, onClose }) => {
    return createPortal(
        <div onClick={onClose} className='fixed inset-0 bg-black/40 z-50 flex'>
            {children}
        </div>, document.body
    )
}

export default Overlay
