import React from 'react';
import { Button, Modal } from 'your-ui-library';

const ExcelOperationsModern = () => {
    const [isModalOpen, setModalOpen] = React.useState(false);

    const toggleModal = () => {
        setModalOpen(!isModalOpen);
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Excel Operations</h1>
            <Button onClick={toggleModal} style={{ display: 'block', margin: 'auto' }}>
                Open Operations
            </Button>
            <Modal isOpen={isModalOpen} onRequestClose={toggleModal}>
                <div style={{ padding: '20px' }}>
                    <h2>Choose your operation</h2>
                    <Button onClick={() => console.log('Import Excel')}>Import Excel</Button>
                    <Button onClick={() => console.log('Export Excel')}>Export Excel</Button>
                    <Button onClick={() => console.log('Analyze Data')}>Analyze Data</Button>
                    <Button onClick={() => console.log('Clear Data')}>Clear Data</Button>
                </div>
            </Modal>
        </div>
    );
};

export default ExcelOperationsModern;