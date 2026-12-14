import { useState } from 'react';
import EditPage from '../ui/EditPage';
import FormSection from '../ui/FormSection';
import AttributesSection from '../ui/AttributesSection';
import TextField from '@mui/material/TextField';
import { useTranslation } from '../common/components/LocalizationProvider';

const DriverPage = () => {
  const t = useTranslation();

  const [item, setItem] = useState();

  const validate = () => item && item.name && item.uniqueId;

  return (
    <EditPage
      endpoint="drivers"
      item={item}
      setItem={setItem}
      validate={validate}
      title={t('sharedDriver')}
    >
      {item && (
        <>
          <FormSection title={t('sharedRequired')}>
            <TextField
              value={item.name || ''}
              onChange={(event) => setItem({ ...item, name: event.target.value })}
              label={t('sharedName')}
            />
            <TextField
              value={item.uniqueId || ''}
              onChange={(event) => setItem({ ...item, uniqueId: event.target.value })}
              label={t('deviceIdentifier')}
            />
          </FormSection>
          <AttributesSection
            attributes={item.attributes}
            setAttributes={(attributes) => setItem({ ...item, attributes })}
            definitions={{}}
          />
        </>
      )}
    </EditPage>
  );
};

export default DriverPage;
