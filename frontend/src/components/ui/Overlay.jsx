import { createPortal } from 'react-dom';

const Overlay = ({ children, onClose }) => {
    return createPortal(
        <div onClick={(e) => {
            if (e.target === e.currentTarget) {
                onClose();
            }
        }} className='fixed inset-0 bg-black/60 z-50 flex items-center justify-center'>
            {children}
        </div>, document.body
    )
}

export default Overlay
