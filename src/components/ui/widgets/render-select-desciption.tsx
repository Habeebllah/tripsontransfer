import { Option } from "../form/select-field";


export default function RenderSelectDesciption(option: Option) {
  return (
    <div className="col-start gap-1">
        <h3 className="text-sm font-medium text-[#111625]">{option.name}</h3>
        <p className="text-xs font-normal text-Grey-500">{option.desc}</p>
    </div>
  )
}
