import { useState } from 'react';
import EditPage from '../ui/EditPage';
import FormSection from '../ui/FormSection';
import AttributesSection from '../ui/AttributesSection';
import { TextField } from '@mui/material';
import { useTranslation } from '../common/components/LocalizationProvider';

const PointPage = () => {
  const t = useTranslation();

  const [item, setItem] = useState();

  const validate = () => item && item.name;

  return (
    <EditPage
      endpoint="points"
      item={item}
      setItem={setItem}
      validate={validate}
      title={t('sharedPoint')}
    >
      {item && (
        <>
          <FormSection title={t('sharedRequired')}>
            <TextField
              value={item.name || ''}
              onChange={(event) => setItem({ ...item, name: event.target.value })}
              label={t('sharedName')}
            />
          </FormSection>
          <FormSection title={t('sharedExtra')} collapsible defaultOpen={false}>
            <TextField
              value={item.description || ''}
              onChange={(event) => setItem({ ...item, description: event.target.value })}
              label={t('sharedDescription')}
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

export default PointPage;
