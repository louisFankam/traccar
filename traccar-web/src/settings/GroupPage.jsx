import { useState } from 'react';
import { useDispatch } from 'react-redux';
import TextField from '@mui/material/TextField';

import EditPage from '../ui/EditPage';
import FormSection from '../ui/FormSection';
import AttributesSection from '../ui/AttributesSection';
import SelectField from '../common/components/SelectField';
import { useTranslation } from '../common/components/LocalizationProvider';
import useCommonDeviceAttributes from '../common/attributes/useCommonDeviceAttributes';
import useGroupAttributes from '../common/attributes/useGroupAttributes';
import { useCatch } from '../reactHelper';
import { groupsActions } from '../store';
import fetchOrThrow from '../common/util/fetchOrThrow';

const GroupPage = () => {
  const dispatch = useDispatch();
  const t = useTranslation();

  const commonDeviceAttributes = useCommonDeviceAttributes(t);
  const groupAttributes = useGroupAttributes(t);

  const [item, setItem] = useState();

  const onItemSaved = useCatch(async () => {
    const response = await fetchOrThrow('api/groups');
    dispatch(groupsActions.refresh(await response.json()));
  });

  const validate = () => item && item.name;

  return (
    <EditPage
      endpoint="groups"
      item={item}
      setItem={setItem}
      validate={validate}
      onItemSaved={onItemSaved}
      title={t('groupDialog')}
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
            <SelectField
              value={item.groupId}
              onChange={(event) => setItem({ ...item, groupId: Number(event.target.value) })}
              endpoint="api/groups"
              label={t('groupParent')}
            />
          </FormSection>
          <AttributesSection
            attributes={item.attributes}
            setAttributes={(attributes) => setItem({ ...item, attributes })}
            definitions={{ ...commonDeviceAttributes, ...groupAttributes }}
          />
        </>
      )}
    </EditPage>
  );
};

export default GroupPage;
