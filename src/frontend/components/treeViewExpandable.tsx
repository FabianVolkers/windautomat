export const TreeViewExpandable = (props: any) => {
  return (
    <li>
      <details open>
        <summary>{props.sectionName}</summary>
        <ul>
          {props.sectionItems.map((item: any) => (
            <li class="selectable" aria-selected="false" data-deployment-id={item.id}>
              {item.name}@{item.machine_fqdn}
            </li>
          ))}
        </ul>
      </details>
    </li>
  );
};
